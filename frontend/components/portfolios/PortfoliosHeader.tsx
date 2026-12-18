import { Upload, Plus } from "lucide-react";
import Button from "@/components/ui/Button";

type Props = {
  count: number;   // grey 10 next to title
  handle: string;  // @mara.shoots
};

export default function PortfoliosHeader({ count, handle }: Props) {
  return (
    <div className="flex items-end gap-4">
      <div>
        <h1 className="text-3xl font-semibold">Portfolios <span className="font-mono text-muted text-base">{count}</span></h1>

        <p className="text-sm text-muted">All your bodies of work. Public ones live on your <a href={`https://pixelport.com/${handle}`} className="font-semibold text-accent">pixelport.com/{handle}</a> profile. Drag to reorder.</p>
      </div>

      <div className="flex gap-2 ml-auto">
        <Button icon={Upload}>Import photos</Button>
        <Button variant="primary" icon={Plus}>New portfolio</Button>
      </div>
    </div>
  );
}
