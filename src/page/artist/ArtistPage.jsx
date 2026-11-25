import PageTopSection from "@/components/common/PageTopSection";
import ArtistSection from "./ArtistSection";
import ArtistDetailPage from "./ArtistDetailPage";

export default function ArtistPage() {
    return (
        <main>
          <PageTopSection title="Artists"/>
          <ArtistSection/>
        </main>
    )
}