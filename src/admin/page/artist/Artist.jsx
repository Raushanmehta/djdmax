import Breadcrumb from "@/admin/components/commons/Breadcrumb";
import ArtistTable from "./ArtistTable";

export default function Artist(){
    return(
        <main>
            <h1 className="text-2xl font-semibold mb-4" >Artist</h1>
            <Breadcrumb/>
            <ArtistTable/>
        </main>
    )
}