import { useState } from "react";
import { toast } from "sonner";


export function usePlaylistActions(){
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
    const [addToPlaylistModalOpen, setAddToPlaylistModalOpen] = useState(false)
    const [selectedProblemId, setSelectedProblemId] = useState(null)

    const handleCreatePlaylist = async(data:any) => {
        try {
            const response = await fetch('/api/playlist', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    name: data.name,
                    description: data.description
                })
            })

            const result = await response.json()

            if(result.success){
                setIsCreateModalOpen(false)
                toast.success("Playlist created successfully")
                return true
            }
            else {
                throw new Error(result.error)
            }
        } catch (error) {
            console.error("Error creating playlist:", error);
            toast.error(error.message || "Failed to create playlist")
            return false
        }
    }


    const handleAddToPlaylist = async(problemId:string, playlistId:string) => {
        try {
            const response = await fetch('/api/playlist/add-problem', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({problemId, playlistId})
            })

            const result = await response.json();

            if(result.success){
                setAddToPlaylistModalOpen(false)
                toast.success("Problem added in playlist")
                return true
            }
            else{
                throw new Error(result.error)
            }
        } catch (error) {
            console.error("Error adding problem in playlist:", error);
            toast.error(error.message || "Failed to add problem in playlist")
            return false
        }
    }

    const openAddToPlaylist = (problemId:any) => {
        setSelectedProblemId(problemId)
        setAddToPlaylistModalOpen(true)
    }

    return {
        isCreateModalOpen,
        openCreateModal: () => setIsCreateModalOpen(true),
        closeCreateModal: () => setIsCreateModalOpen(false),
        handleCreatePlaylist,

        // Add to playlist modal
        addToPlaylistModalOpen,
        selectedProblemId,
        openAddToPlaylist,
        closeAddToPlaylistModal: () => setAddToPlaylistModalOpen(false),
        handleAddToPlaylist
    }

}


// understand on chatgpt