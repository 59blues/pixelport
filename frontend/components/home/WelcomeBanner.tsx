// 🛠 YOUR TURN
import { Upload, Plus } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

type Props = {
  name: string;
  avatarUrl?: string;
  shootsThisWeek: number;
  photosToReview: number;
  galleriesExpiring: number;
};

export default function WelcomeBanner({ name, avatarUrl, shootsThisWeek, photosToReview, galleriesExpiring }: Props) {
  return (
    <Card className="flex items-center gap-4 p-5">
      {/* TODO 1: round avatar (size-12 rounded-full). If there's no avatarUrl, show a bg-subtle circle instead. */}

      <div>
        {/* TODO 2: "Good morning, {name}." — text-2xl font-semibold
              Stretch goal: pick morning / afternoon / evening from new Date().getHours() */}
        <h1>Hello {name}</h1>

        {/* TODO 3: summary line in text-muted. "1 shoot this week" is bold (font-semibold text-ink).
              Stretch goal: "1 shoot" vs "2 shoots" — pluralise based on the number. */}
        <p>
          You have {shootsThisWeek} shoot this week, {photosToReview} photos to review, and {galleriesExpiring} gallery expiring soon.
        </p>
      </div>

      {/* TODO 4: push these to the right with ml-auto */}
      <div className="flex gap-2">
        <Button icon={Upload}>Upload</Button>
        <Button variant="primary" icon={Plus}>New project</Button>
      </div>
    </Card>
  );
}
