import Image from "next/image";
import { Linktree } from "@/components/linktree";
import { PageIntro } from "@/components/page-intro";

export default function HomePage() {
  return (
    <PageIntro>
      <div className="page-shell">
        <div className="hero-photo">
          <Image src="/hero.png" alt="" fill priority sizes="100vw" />
        </div>
        <Linktree />
      </div>
    </PageIntro>
  );
}
