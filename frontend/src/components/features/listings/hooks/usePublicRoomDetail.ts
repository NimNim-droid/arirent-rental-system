import { useCallback, useEffect, useMemo, useState } from "react";
import { listingsService } from "@/lib/services/listings";
import { getErrorMessage } from "@/lib/errors";
import { loadProspectDraft } from "../prospect-storage";
import type { ListingPhoto, PublicRoom } from "@/lib/types";

export function usePublicRoomDetail(id?: string) {
  const [room, setRoom] = useState<PublicRoom | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visitOpen, setVisitOpen] = useState(false);
  const [hasRequestedVisit, setHasRequestedVisit] = useState(false);

  const loadRoom = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError("");
    try {
      const data = await listingsService.getPublicRoom(id);
      setRoom(data);
    } catch (err) {
      setError(getErrorMessage(err, "Unit details could not be loaded."));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRoom();
  }, [loadRoom]);

  useEffect(() => {
    if (!id) {
      setHasRequestedVisit(false);
      return;
    }
    const draft = loadProspectDraft();
    setHasRequestedVisit(Boolean(draft?.inquiry_id && draft.room_id === id));
  }, [id]);

  const markVisitRequested = useCallback(() => {
    setHasRequestedVisit(true);
  }, []);

  const roomPhotoCount = useMemo(
    () => (room?.photos ?? []).filter((p) => Boolean(p.url)).length,
    [room]
  );

  const combinedPhotos = useMemo<ListingPhoto[]>(() => {
    if (!room) return [];
    const buildingPhotos = room.property?.photos ?? [];
    return [...room.photos, ...buildingPhotos];
  }, [room]);

  const isUsingBuildingPhotoFallback = useMemo(() => {
    if (!room) return false;
    const validCombined = combinedPhotos.filter((p) => Boolean(p.url)).length;
    return roomPhotoCount === 0 && validCombined > 0;
  }, [room, roomPhotoCount, combinedPhotos]);

  return {
    room,
    loading,
    error,
    visitOpen,
    setVisitOpen,
    hasRequestedVisit,
    markVisitRequested,
    combinedPhotos,
    isUsingBuildingPhotoFallback,
  };
}
