import 'reflect-metadata';
// import { Bench } from 'tinybench';
import {DataSource} from 'typeorm';
import {Pool} from 'pg';

import {User} from '../user/entity/user.entity';
import {Listing} from '../listing/entity/listing.entity';
import {CarDetails} from '../listing/entity/car-details.entity';
import {Car} from '../listing/entity/car.entity';
import {ListingImage} from '../listing/entity/listing-image.entity';
import {Otp} from '../otp/entity/otp.entity';

import {BodyType, BRANDS, FuelType, ListingStatus, Transmission,} from '@carvia/shared';

type BenchInstance = any;

type BenchSuccessResult = {
  hz: number;
  mean: number;
  min: number;
  max: number;
  p95: number;
  p99: number;
  samplesCount: number;
};
const DB_CONFIG = {
  host: 'postgres',
  port: 5432,
  username: 'postgres',
  password: 'password',
  database: 'carvia_db',
};

const BENCH_TIME_MS = 3000;
const BULK_SIZE = 100;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function randomEmail(): string {
  return `bench_${Math.random().toString(36).slice(2, 10)}_${Date.now()}@bench.local`;
}

function randomOf<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomEnum<T extends Record<string, string>>(e: T): T[keyof T] {
  return randomOf(Object.values(e) as T[keyof T][]);
}

// Fix #1 — TaskResult to union (Successful | Aborted), zawężamy typ type guardem
// żeby mieć dostęp do hz, mean, p95, p99, samples itd.
function getSuccessResult(task: any): BenchSuccessResult {
  const r = task.result;

  if (!r || typeof r !== 'object') {
    throw new Error(`Task "${task.name}" nie zwrocil poprawnych wynikow`);
  }

  // tinybench <=5: flat shape { hz, mean, min, max, p95, p99, samples }
  if (typeof r.hz === 'number') {
    return {
      hz: r.hz,
      mean: typeof r.mean === 'number' ? r.mean : 0,
      min: typeof r.min === 'number' ? r.min : 0,
      max: typeof r.max === 'number' ? r.max : 0,
      p95: typeof r.p95 === 'number' ? r.p95 : 0,
      p99: typeof r.p99 === 'number' ? r.p99 : 0,
      samplesCount: Array.isArray(r.samples) ? r.samples.length : 0,
    };
  }

  // tinybench >=6: nested shape { throughput, latency, state, ... }
  const throughput = r.throughput;
  const latency = r.latency;

  const hz = typeof throughput?.mean === 'number' ? throughput.mean : 0;
  const mean =
    typeof latency?.mean === 'number'
      ? latency.mean
      : typeof r.period === 'number'
        ? r.period
        : 0;
  const min = typeof latency?.min === 'number' ? latency.min : 0;
  const max = typeof latency?.max === 'number' ? latency.max : 0;
  const p95 = typeof latency?.p95 === 'number' ? latency.p95 : 0;
  const p99 = typeof latency?.p99 === 'number' ? latency.p99 : 0;
  const samplesCount =
    typeof latency?.samplesCount === 'number'
      ? latency.samplesCount
      : typeof throughput?.samplesCount === 'number'
        ? throughput.samplesCount
        : 0;

  return {
    hz,
    mean,
    min,
    max,
    p95,
    p99,
    samplesCount,
  };
}

// ─── WYNIKI ──────────────────────────────────────────────────────────────────

// Fix #2 — bench.name jest read-only w tinybench, przekazujemy label jako param
function printResults(label: string, bench: any): void {
  const sep = '─'.repeat(90);
  console.log(`\n📊  ${label}`);
  console.log(sep);

  const rows = bench.tasks.map((task) => {
    const r = getSuccessResult(task);
    return {
      '': task.name.startsWith('TypeORM') ? '🟠 TypeORM' : '🔵 Raw SQL',
      Test: task.name.replace(/^(TypeORM|Raw SQL) │ /, ''),
      'ops/s': Math.round(r.hz).toLocaleString('pl-PL'),
      'avg ms': r.mean.toFixed(3),
      'min ms': r.min.toFixed(3),
      'max ms': r.max.toFixed(3),
      'p95 ms': r.p95.toFixed(3),
      'p99 ms': r.p99.toFixed(3),
      samples: r.samplesCount,
    };
  });

  console.table(rows);

  const [a, b] = bench.tasks;
  const ra = getSuccessResult(a);
  const rb = getSuccessResult(b);

  if (ra.hz <= 0 || rb.hz <= 0) {
    console.log(
      '  ⚠️ Brak poprawnych metryk (hz=0). Sprawdz task.result.state i ewentualne bledy zapytan.',
    );
    console.log('');
    return;
  }

  const ratio = ra.hz / rb.hz;
  if (ratio >= 1) {
    console.log(`  ✅ TypeORM szybszy o ${((ratio - 1) * 100).toFixed(1)}%`);
  } else {
    console.log(
      `  ✅ Raw SQL szybszy o ${((1 / ratio - 1) * 100).toFixed(1)}%`,
    );
  }
  console.log('');
}

// ─── SEEDING ─────────────────────────────────────────────────────────────────

async function seed(ds: DataSource): Promise<void> {
  const userRepo = ds.getRepository(User);
  const existingCount = await userRepo.count();

  if (existingCount >= 500) {
    console.log(
      `✓  Dane już istnieją (${existingCount} użytkowników) — pomijam seeding\n`,
    );
    return;
  }

  console.log('🌱 Seedowanie danych testowych...');

  const users: User[] = [];
  for (let i = 0; i < 500; i++) {
    users.push(
      userRepo.create({
        name: `Bench User ${i}`,
        email: `seed_user_${i}_${Date.now()}@bench.local`,
        password: '$2b$10$hashedpasswordhash',
        accountStatus: i % 4 === 0 ? 'unverified' : 'verified',
      }),
    );
  }
  await userRepo.save(users);
  console.log(`  ✓ Dodano ${users.length} użytkowników`);

  const listingRepo = ds.getRepository(Listing);
  const carRepo = ds.getRepository(CarDetails);
  const carDetailsRepo = ds.getRepository(Car);
  const imgRepo = ds.getRepository(ListingImage);

  const locations = [
    'Wrocław',
    'Warszawa',
    'Kraków',
    'Gdańsk',
    'Poznań',
    'Łódź',
  ];
  const colors = [
    'Czarny',
    'Biały',
    'Czerwony',
    'Niebieski',
    'Szary',
    'Srebrny',
  ];

  for (let i = 0; i < 200; i++) {
    const author = randomOf(users);
    const brand = randomOf(BRANDS);
    const model = `Model-${i % 20}`;

    const car = carDetailsRepo.create({
      brand,
      model,
    });

    const carDetails = carRepo.create({
      car,
      year: 2010 + (i % 14),
      mileage: Math.floor(Math.random() * 300000),
      fuelType: randomEnum(FuelType),
      transmission: randomEnum(Transmission),
      bodyType: randomEnum(BodyType),
      engineSize: randomOf([1200, 1400, 1600, 1800, 2000, 2500, 3000]),
      power: 70 + Math.floor(Math.random() * 300),
      color: randomOf(colors),
      vin: `WBA${i.toString().padStart(14, '0')}`,
      doors: randomOf([2, 4, 5]),
    });

    const images = [
      imgRepo.create({
        filename: `listing_${i}_1.jpg`,
        url: `https://cdn.example.com/${i}_1.jpg`,
      }),
      imgRepo.create({
        filename: `listing_${i}_2.jpg`,
        url: `https://cdn.example.com/${i}_2.jpg`,
      }),
      imgRepo.create({
        filename: `listing_${i}_3.jpg`,
        url: `https://cdn.example.com/${i}_3.jpg`,
      }),
    ];

    await listingRepo.save(
      listingRepo.create({
        title: `${brand} ${model} ${carDetails.year}`,
        description: `Sprzedam samochód ${brand} ${model}. Rocznik ${carDetails.year}, przebieg ${carDetails.mileage} km. Stan bardzo dobry.`,
        price: 5000 + Math.floor(Math.random() * 150000),
        status: i % 6 === 0 ? ListingStatus.INACTIVE : ListingStatus.ACTIVE,
        location: randomOf(locations),
        phoneNumber: `+48${600_000_000 + i}`,
        author,
        carDetails,
        images,
      }),
    );
  }

  console.log('  ✓ Dodano 200 ogłoszeń z relacjami');
  console.log('✓  Seeding zakończony\n');
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const { Bench } = await import('tinybench');

  console.log('\n╔══════════════════════════════════════════════════════╗');
  console.log('║    TypeORM vs Raw SQL — Benchmark (Tinybench)        ║');
  console.log('╚══════════════════════════════════════════════════════╝\n');

  const ds = new DataSource({
    type: 'postgres',
    host: DB_CONFIG.host,
    port: DB_CONFIG.port,
    database: DB_CONFIG.database,
    username: DB_CONFIG.username,
    password: DB_CONFIG.password,
    entities: [User, Listing, CarDetails, Car, ListingImage, Otp],
    synchronize: false,
    logging: false,
  });
  await ds.initialize();
  console.log('✓  TypeORM DataSource połączony');

  const pool = new Pool({
    host: DB_CONFIG.host,
    port: DB_CONFIG.port,
    database: DB_CONFIG.database,
    user: DB_CONFIG.username,
    password: DB_CONFIG.password,
    max: 10,
  });
  console.log('✓  pg Pool połączony');

  await seed(ds);

  const userRepo = ds.getRepository(User);
  const listingRepo = ds.getRepository(Listing);

  const sampleUsers = await userRepo.find({ take: 20, select: { id: true } });
  const sampleListings = await listingRepo.find({
    take: 20,
    select: { id: true },
  });

  if (!sampleUsers.length || !sampleListings.length) {
    throw new Error('Brak danych w bazie — sprawdź seeding');
  }

  const userId = sampleUsers[0].id;
  const listingId = sampleListings[0].id;

  const allBenches: Array<{ name: string; bench: BenchInstance }> = [];

  // 1. findOne User
  const b1 = new Bench({ time: BENCH_TIME_MS });
  b1.add('TypeORM │ findOneBy({ id })', async () => {
    await userRepo.findOneBy({ id: userId });
  });
  b1.add('Raw SQL │ SELECT WHERE id=$1', async () => {
    await pool.query(
      `SELECT id, name, email, "accountStatus" FROM "user" WHERE id = $1`,
      [userId],
    );
  });
  allBenches.push({ name: '1. findOne User by ID', bench: b1 });

  // 2. findMany Users
  const b2 = new Bench({ time: BENCH_TIME_MS });
  b2.add('TypeORM │ find({ take: 100 })', async () => {
    await userRepo.find({ take: 100 });
  });
  b2.add('Raw SQL │ SELECT ... LIMIT 100', async () => {
    await pool.query(
      `SELECT id, name, email, "accountStatus" FROM "user" LIMIT 100`,
    );
  });
  allBenches.push({ name: '2. findMany Users (100 rows)', bench: b2 });

  // 3. findOne Listing (eager: author + carDetails + images)
  const b3 = new Bench({ time: BENCH_TIME_MS });
  b3.add(
    'TypeORM │ findOneBy (eager: author + carDetails + images)',
    async () => {
      await listingRepo.findOneBy({ id: listingId });
    },
  );
  b3.add(
    'Raw SQL │ SELECT + LEFT JOIN (author, carDetails, images)',
    async () => {
      await pool.query(
        `SELECT
         l.id, l.title, l.description, l.price, l.status,
        l.location, l."phoneNumber", l."createdAt", l."updatedAt",
         u.id   AS u_id,   u.name AS u_name,   u.email AS u_email,
         cd.id  AS cd_id,  cd.brand, cd.model,  cd.year,
        cd.mileage, cd."fuelType", cd.transmission, cd."bodyType",
        cd."engineSize", cd.power, cd.color, cd.vin, cd.doors,
         li.id  AS img_id, li.filename, li.url
       FROM listing l
       LEFT JOIN "user"         u  ON u.id  = l."authorId"
       LEFT JOIN car_details    cd ON cd.id = l."carDetailsId"
       LEFT JOIN listing_image  li ON li."listingId" = l.id
       WHERE l.id = $1`,
        [listingId],
      );
    },
  );
  allBenches.push({ name: '3. findOne Listing (eager relations)', bench: b3 });

  // 4. findMany Listings (eager)
  const b4 = new Bench({ time: BENCH_TIME_MS });
  b4.add('TypeORM │ find({ take: 50 }) eager', async () => {
    await listingRepo.find({ take: 50 });
  });
  b4.add('Raw SQL │ SELECT 50 + JOINs', async () => {
    await pool.query(
      `SELECT
         l.id, l.title, l.price, l.status, l.location,
         u.name AS author_name, u.email AS author_email,
        cd.brand, cd.model, cd.year, cd."fuelType", cd.transmission,
         li.url AS image_url
       FROM listing l
       LEFT JOIN "user"        u  ON u.id  = l."authorId"
       LEFT JOIN car_details   cd ON cd.id = l."carDetailsId"
       LEFT JOIN listing_image li ON li."listingId" = l.id
       LIMIT 50`,
    );
  });
  allBenches.push({ name: '4. findMany Listings 50 (eager)', bench: b4 });

  // 5. Filter by status
  const b5 = new Bench({ time: BENCH_TIME_MS });
  b5.add('TypeORM │ findBy({ status: ACTIVE })', async () => {
    await listingRepo.findBy({ status: ListingStatus.ACTIVE });
  });
  b5.add("Raw SQL │ WHERE status = 'active'", async () => {
    await pool.query(
      `SELECT id, title, price, status, location FROM listing WHERE status = 'active'`,
    );
  });
  allBenches.push({ name: '5. Filter by status=ACTIVE', bench: b5 });

  // 6. COUNT by status
  const b6 = new Bench({ time: BENCH_TIME_MS });
  b6.add('TypeORM │ QueryBuilder + groupBy(status)', async () => {
    await listingRepo
      .createQueryBuilder('l')
      .select('l.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('l.status')
      .getRawMany();
  });
  b6.add('Raw SQL │ GROUP BY status', async () => {
    await pool.query(
      `SELECT status, COUNT(*) AS count FROM listing GROUP BY status`,
    );
  });
  allBenches.push({ name: '6. Aggregate: COUNT by status', bench: b6 });

  // 7. AVG/MIN/MAX by brand
  const b7 = new Bench({ time: BENCH_TIME_MS });
  b7.add('TypeORM │ QueryBuilder AVG/MIN/MAX + JOIN CarDetails', async () => {
    await listingRepo
      .createQueryBuilder('l')
      .leftJoin('l.carDetails', 'cd')
      .select('cd.brand', 'brand')
      .addSelect('AVG(l.price)', 'avgPrice')
      .addSelect('MIN(l.price)', 'minPrice')
      .addSelect('MAX(l.price)', 'maxPrice')
      .addSelect('COUNT(*)', 'count')
      .groupBy('cd.brand')
      .getRawMany();
  });
  b7.add('Raw SQL │ AVG/MIN/MAX + GROUP BY brand', async () => {
    await pool.query(
      `SELECT cd.brand,
              AVG(l.price) AS avg_price,
              MIN(l.price) AS min_price,
              MAX(l.price) AS max_price,
              COUNT(*)     AS count
       FROM listing l
       JOIN car_details cd ON cd.id = l."carDetailsId"
       GROUP BY cd.brand`,
    );
  });
  allBenches.push({
    name: '7. Aggregate: AVG/MIN/MAX price by brand',
    bench: b7,
  });

  // 8. Bulk Insert
  const b8 = new Bench({ time: BENCH_TIME_MS });
  b8.add(`TypeORM │ save() ${BULK_SIZE} Users (batch)`, async () => {
    const batch = Array.from({ length: BULK_SIZE }, (_, i) =>
      userRepo.create({
        name: `Bulk ${i}`,
        email: randomEmail(),
        password: '$2b$10$xxxx',
        accountStatus: 'unverified',
      }),
    );
    const saved = await userRepo.save(batch);
    await userRepo.delete(saved.map((u) => u.id));
  });
  b8.add(`Raw SQL │ INSERT ${BULK_SIZE} Users (multi-value)`, async () => {
    const placeholders: string[] = [];
    const values: (string | number)[] = [];
    let idx = 1;
    for (let i = 0; i < BULK_SIZE; i++) {
      placeholders.push(`($${idx++}, $${idx++}, $${idx++}, $${idx++})`);
      values.push(`Bulk ${i}`, randomEmail(), '$2b$10$xxxx', 'unverified');
    }
    const res = await pool.query(
      `INSERT INTO "user" (name, email, password, "accountStatus")
       VALUES ${placeholders.join(', ')} RETURNING id`,
      values,
    );
    const ids = res.rows.map((r: { id: number }) => r.id);
    await pool.query(`DELETE FROM "user" WHERE id = ANY($1)`, [ids]);
  });
  allBenches.push({ name: `8. Bulk Insert ${BULK_SIZE} Users`, bench: b8 });

  // 9. Update
  const b9 = new Bench({ time: BENCH_TIME_MS });
  b9.add('TypeORM │ update(id, partial)', async () => {
    await userRepo.update(userId, { name: `Updated ${Date.now()}` });
  });
  b9.add('Raw SQL │ UPDATE SET name WHERE id', async () => {
    await pool.query(`UPDATE "user" SET name = $1 WHERE id = $2`, [
      `Updated ${Date.now()}`,
      userId,
    ]);
  });
  allBenches.push({ name: '9. Update single User', bench: b9 });

  // 10. Delete cycle
  const b10 = new Bench({ time: BENCH_TIME_MS });
  b10.add('TypeORM │ save() + remove()', async () => {
    const u = userRepo.create({
      name: 'ToDelete',
      email: randomEmail(),
      password: 'x',
      accountStatus: 'unverified',
    });
    const saved = await userRepo.save(u);
    await userRepo.remove(saved);
  });
  b10.add('Raw SQL │ INSERT + DELETE', async () => {
    const res = await pool.query(
      `INSERT INTO "user" (name, email, password, "accountStatus")
       VALUES ($1,$2,$3,$4) RETURNING id`,
      ['ToDelete', randomEmail(), 'x', 'unverified'],
    );
    await pool.query(`DELETE FROM "user" WHERE id = $1`, [res.rows[0].id]);
  });
  allBenches.push({
    name: '10. Delete User (insert→delete cycle)',
    bench: b10,
  });

  // 11. Transaction
  const b11 = new Bench({ time: BENCH_TIME_MS });
  b11.add('TypeORM │ queryRunner transaction', async () => {
    const qr = ds.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();
    try {
      const email = randomEmail();
      // Fix #3 — qr.manager.save zwraca unknown[], rzutujemy na User
      const newUser = (await qr.manager.save(
        User,
        userRepo.create({
          name: 'TX',
          email,
          password: 'x',
          accountStatus: 'unverified',
        }),
      )) as User;
      await qr.manager.update(User, userId, { accountStatus: 'verified' });
      await qr.commitTransaction();
      await qr.manager.delete(User, newUser.id);
    } catch {
      await qr.rollbackTransaction();
    } finally {
      await qr.release();
    }
  });
  b11.add('Raw SQL │ BEGIN + INSERT + UPDATE + COMMIT', async () => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const res = await client.query(
        `INSERT INTO "user" (name, email, password, "accountStatus")
         VALUES ($1,$2,$3,$4) RETURNING id`,
        ['TX', randomEmail(), 'x', 'unverified'],
      );
      await client.query(
        `UPDATE "user" SET "accountStatus" = 'verified' WHERE id = $1`,
        [userId],
      );
      await client.query('COMMIT');
      await client.query(`DELETE FROM "user" WHERE id = $1`, [res.rows[0].id]);
    } catch {
      await client.query('ROLLBACK');
    } finally {
      client.release();
    }
  });
  allBenches.push({ name: '11. Transaction (INSERT + UPDATE)', bench: b11 });

  // 12. Search ILIKE
  const b12 = new Bench({ time: BENCH_TIME_MS });
  b12.add('TypeORM │ QueryBuilder LIKE title + filter status', async () => {
    await listingRepo
      .createQueryBuilder('l')
      .where('l.title ILIKE :q', { q: '%BMW%' })
      .andWhere('l.status = :s', { s: ListingStatus.ACTIVE })
      .leftJoinAndSelect('l.carDetails', 'cd')
      .take(20)
      .getMany();
  });
  b12.add('Raw SQL │ ILIKE + WHERE status + JOIN + LIMIT', async () => {
    await pool.query(
      `SELECT l.id, l.title, l.price, l.status,
              cd.brand, cd.model, cd.year
       FROM listing l
       JOIN car_details cd ON cd.id = l."carDetailsId"
       WHERE l.title ILIKE $1 AND l.status = 'active'
       LIMIT 20`,
      ['%BMW%'],
    );
  });
  allBenches.push({ name: '12. Search ILIKE + filter + JOIN', bench: b12 });

  // ─── URUCHOM ──────────────────────────────────────────────────────────────

  console.log(
    `▶  Uruchamianie ${allBenches.length} benchmarków (${BENCH_TIME_MS / 1000}s każdy)...\n`,
  );

  for (const { name, bench } of allBenches) {
    process.stdout.write(`  ⏱  ${name} ... `);
    // Fix #4 — bench.warmup() zwraca Boolean w nowszych wersjach tinybench,
    // nie jest callable — usuwamy, bench.run() zawiera własny warmup
    await bench.run();
    process.stdout.write('OK\n');
    // Fix #5 — bench.name jest readonly, przekazujemy label jako argument funkcji
    printResults(name, bench);
  }

  // ─── PODSUMOWANIE ─────────────────────────────────────────────────────────

  console.log(
    '\n╔══════════════════════════════════════════════════════════════╗',
  );
  console.log(
    '║                   ZBIORCZE PODSUMOWANIE                     ║',
  );
  console.log(
    '╚══════════════════════════════════════════════════════════════╝\n',
  );

  const summary = allBenches.map(({ name, bench }) => {
    const [typeorm, raw] = bench.tasks;
    // Fix #6 — używamy getSuccessResult zamiast .result! żeby zawęzić union type
    const r1 = getSuccessResult(typeorm);
    const r2 = getSuccessResult(raw);
    const hasValidMetrics = r1.hz > 0 && r2.hz > 0;
    const ratio = hasValidMetrics ? r1.hz / r2.hz : NaN;
    const winner = hasValidMetrics
      ? ratio >= 1
        ? '🟠 TypeORM'
        : '🔵 Raw SQL'
      : 'n/d';
    const diff = hasValidMetrics
      ? ratio >= 1
        ? `+${((ratio - 1) * 100).toFixed(1)}%`
        : `-${((1 / ratio - 1) * 100).toFixed(1)}%`
      : 'n/d';

    return {
      Test: name,
      'TypeORM ops/s': Math.round(r1.hz).toLocaleString('pl-PL'),
      'Raw SQL ops/s': Math.round(r2.hz).toLocaleString('pl-PL'),
      Zwycięzca: winner,
      Różnica: diff,
    };
  });

  console.table(summary);

  await ds.destroy();
  await pool.end();
  console.log('\n✅ Benchmark zakończony. Połączenia zamknięte.\n');
}

main().catch((err) => {
  console.error('❌ Błąd benchmarku:', err);
  process.exit(1);
});
