import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";



export function ProblemsHeader({onCreatePlaylist}:any){
    return (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Problems</h1>
                <p className="text-muted-foreground">
                    Manage and solve coding problems
                </p>
            </div>
            <Button onClick={onCreatePlaylist} className="gap-2">
                <Plus />
                Create Playlist
            </Button>
        </div>
    )
}