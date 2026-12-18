import { Pencil, Share2, Ellipsis, Check } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { PinnedPortfolio } from "@/lib/types";
import Badge, { type Tone } from "@/components/ui/Badge";

type Props = {
  portfolio: PinnedPortfolio;
};

export default function PinnedPortfolioCard({ portfolio }: Props) {
  const {
    title,
    category,
    date,
    photoCount,
    size,
    views,
    selected,
    approved,
    comments,
    publishedAgo,
  } = portfolio;

  return (
    <section className="flex flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        Pinned · most recent
      </p>

      <Card className="flex flex-col lg:grid lg:grid-cols-2 overflow-hidden">

        {/* LEFT */}
        <div className="relative bg-subtle min-h-72">
          <Badge tone="success">
            <div>Just published · {publishedAgo}</div>
          </Badge>

          <div>
            {/* cover image */}
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-6">
          <p className="font-mono text-xs uppercase text-muted">
            {category} · {date}
          </p>

          <h2 className="font-bold text-2xl ">{title}</h2>

          {/* TODO 5: thumbnail strip — map over previewUrls, then a final tile showing
              "+{photoCount - previewUrls.length}". Remember the key prop! */}

          <div className="mt-2 flex items-center pb-20 text-sm gap-4">
            <Metric value={approved} label="Approved" highlight={true}/>
            <Metric value={selected} label="selected"/>
            <Metric value={photoCount} label="Photos" />
          </div>
           
          <div className="flex gap-2 pt-5 border-t border-border">
            <Button variant="primary" icon={Pencil}>
              Open editor
            </Button>
            <Button icon={Share2}>Share with clients</Button>
          </div>
        </div>
      </Card>
    </section>
  );
}

function Metric({ value, label, highlight}: { value: number; label: string; highlight?: boolean}) {
    return (
        <div className="flex flex-col">
            <span className={`font-bold text-2xl ${highlight ? 'text-accent text-2xl' : 'text-muted' }`}>
                {value}
            </span>
            <span className={`${highlight ? 'text-accent' : 'text-muted'}`}>
                {label}
            </span>
        </div>
    )
}


