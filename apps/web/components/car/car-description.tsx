import { Card, CardContent, CardHeader, CardTitle } from "@carvia/ui/card";
import DOMPurify from "isomorphic-dompurify";

interface CarDescriptionProps {
  description: string;
}

export const CarDescription = ({ description }: CarDescriptionProps) => {
  const safeHtml = DOMPurify.sanitize(description);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Description</CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className="prose prose-sm max-w-none text-foreground"
          dangerouslySetInnerHTML={{ __html: safeHtml }}
        />

        {/*<div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">*/}
        {/*  <div className="flex items-center gap-1.5">*/}
        {/*    <Clock className="h-4 w-4" />*/}
        {/*    <span>7 kwietnia 2026, 11:38</span>*/}
        {/*  </div>*/}
        {/*  <div className="flex items-center gap-1.5">*/}
        {/*    <Hash className="h-4 w-4" />*/}
        {/*    <span>ID: 6145929830</span>*/}
        {/*  </div>*/}
        {/*</div>*/}
      </CardContent>
    </Card>
  );
};
