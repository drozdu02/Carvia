import { Injectable, OnModuleInit } from '@nestjs/common';
import * as ort from 'onnxruntime-node';
import sharp from 'sharp';
import { join } from 'path';

@Injectable()
export class PredictService implements OnModuleInit {
  private session: ort.InferenceSession;

  async onModuleInit() {
    const modelPath = join(__dirname, 'models', 'carvia-model.onnx');
    this.session = await ort.InferenceSession.create(modelPath);
  }

  async prepareImage(imageBuffer: Buffer) {
    const { data } = await sharp(imageBuffer)
      .resize(224, 224, { fit: 'fill' })
      .ensureAlpha(1)
      .raw()
      .toBuffer({ resolveWithObject: true });

    const mean = [0.485, 0.456, 0.406];
    const std = [0.229, 0.224, 0.225];

    const float32Array = new Float32Array(3 * 224 * 224);
    for (let i = 0; i < 224 * 224; i++) {
      float32Array[i] = (data[i * 3] / 255.0 - mean[0]) / std[0];
      float32Array[224 * 224 + i] =
        (data[i * 3 + 1] / 255.0 - mean[1]) / std[1];
      float32Array[2 * 224 * 224 + i] =
        (data[i * 3 + 2] / 255.0 - mean[2]) / std[2];
    }

    return new ort.Tensor('float32', float32Array, [1, 3, 224, 224]);
  }
  
  async predict(tensor: ort.Tensor) {
    const feeds = { [this.session.inputNames[0]]: tensor };
    const results = await this.session.run(feeds);

    const outputData = results[this.session.outputNames[0]].data as Float32Array;
    const probabilities = this.softmax(outputData);
    const classId = this.argmax(probabilities);
    const confidence = probabilities[classId];

    return {
      classId,
      confidence,
      allProbabilities: probabilities,
    };
  }


  private softmax(logits: Float32Array): number[] {
    const maxLogit = Math.max(...logits);
    const scores = Array.from(logits).map((logit) => Math.exp(logit - maxLogit));
    const sum = scores.reduce((a, b) => a + b, 0);
    return scores.map((score) => score / sum);
  }

  private argmax(array: number[]): number {
    return array.reduce(
      (bestIndex, currentValue, currentIndex, arr) =>
        currentValue > arr[bestIndex] ? currentIndex : bestIndex,
      0,
    );
  }
}
