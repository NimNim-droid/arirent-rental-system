import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowRight, Calendar, CheckCircle2, Phone } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button, buttonStyles } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquiriesService } from "@/lib/services/inquiries";
import { getErrorMessage } from "@/lib/errors";
import { formatDate, formatCompactCurrency } from "@/lib/formatters";
import { loadProspectDraft, saveProspectDraft } from "./prospect-storage";
import { formatRoomLabel } from "./listing-helpers";
import type { Inquiry, PreferredVisitTime, PublicRoom } from "@/lib/types";

interface ScheduleVisitModalProps {
  open: boolean;
  onClose: () => void;
  property: {
    id: string;
    name: string;
    address: string;
    contact_phone?: string | null;
  };
  /** Pre-selected room when opened from a specific unit card or room page */
  selectedRoom?: {
    id: string;
    room_number: string;
    rent: number;
    is_available?: boolean;
  } | null;
  /** Optional list of rooms in the property so the visitor can choose one */
  availableRooms?: PublicRoom[];
  /** Called immediately after a viewing inquiry is submitted */
  onSubmitted?: (inquiry: Inquiry) => void;
}

export function ScheduleVisitModal({
  open,
  onClose,
  property,
  selectedRoom = null,
  availableRooms = [],
  onSubmitted,
}: ScheduleVisitModalProps) {
  const todayIso = new Date().toISOString().split("T")[0];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [roomId, setRoomId] = useState(selectedRoom?.id ?? "");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<PreferredVisitTime | "">("afternoon");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedInquiry, setSubmittedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    if (!open) return;
    setSubmittedInquiry(null);
    setError("");
    setRoomId(selectedRoom?.id ?? "");

    const saved = loadProspectDraft();
    if (saved) {
      setName((prev) => prev || saved.name || "");
      setPhone((prev) => prev || saved.phone || "");
      setEmail((prev) => prev || saved.email || "");
    }
  }, [open, selectedRoom?.id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await inquiriesService.submitPublicInquiry({
        property_id: property.id,
        room_id: roomId || null,
        name,
        phone,
        email,
        preferred_date: preferredDate || undefined,
        preferred_time: preferredTime || undefined,
        message,
      });

      saveProspectDraft({
        inquiry_id: res.data.id,
        property_id: property.id,
        room_id: roomId || undefined,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
      });

      setSubmittedInquiry(res.data);
      onSubmitted?.(res.data);
    } catch (err) {
      setError(getErrorMessage(err, "Unable to send your viewing request. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  if (submittedInquiry) {
    const cleanPhone = property.contact_phone?.replace(/[^0-9+]/g, "");
    const canApplyDirectly = Boolean(selectedRoom && selectedRoom.is_available !== false);

    return (
      <Modal
        open={open}
        onClose={onClose}
        title="Viewing Request Sent"
        footer={
          <div className="flex w-full flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <Button
              type="button"
              variant={canApplyDirectly ? "secondary" : "primary"}
              onClick={onClose}
              className="h-11 sm:h-9 w-full sm:w-auto rounded-xl sm:rounded-lg font-semibold"
            >
              Done
            </Button>
            {canApplyDirectly && selectedRoom && (
              <Link
                to={`/register?room=${selectedRoom.id}`}
                onClick={onClose}
                className={buttonStyles({
                  variant: "primary",
                  className: "h-11 sm:h-9 w-full sm:w-auto rounded-xl sm:rounded-lg font-semibold",
                })}
              >
                <span>Apply for {formatRoomLabel(selectedRoom.room_number)}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl border border-success-border bg-success-bg p-3.5">
            <CheckCircle2 className="h-5 w-5 text-success-fg shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-fg">
              <p className="font-semibold text-success-fg">
                The property manager has received your visit request.
              </p>
              <p className="mt-0.5 text-fg-soft">
                They will reach out to <strong>{submittedInquiry.phone}</strong> to confirm your
                viewing schedule at <strong>{property.name}</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-edge bg-inset p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted">Property</span>
              <span className="font-semibold text-fg text-right">{property.name}</span>
            </div>
            {submittedInquiry.room && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted">Unit to Inspect</span>
                <span className="font-semibold text-fg tabular-nums text-right">
                  {formatRoomLabel(submittedInquiry.room.room_number)} ({formatCompactCurrency(submittedInquiry.room.rent)}/mo)
                </span>
              </div>
            )}
            {submittedInquiry.preferred_date && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted">Preferred Date</span>
                <span className="font-semibold text-fg text-right">
                  {formatDate(submittedInquiry.preferred_date)}
                  {submittedInquiry.preferred_time
                    ? ` (${submittedInquiry.preferred_time})`
                    : ""}
                </span>
              </div>
            )}
          </div>

          <p className="text-xs text-muted leading-relaxed">
            Booking a visit is free and does not lock the room. Whenever you&apos;re ready to
            reserve it, tap <strong className="text-fg">Apply</strong> — we&apos;ve saved your
            contact details so you won&apos;t have to retype them.
          </p>

          {cleanPhone && (
            <div className="pt-1">
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-strong"
              >
                <Phone className="h-3.5 w-3.5" />
                Need an immediate answer? Call {property.contact_phone}
              </a>
            </div>
          )}
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Book a Free Viewing"
      footer={
        <div className="flex w-full items-center justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
            className="h-11 sm:h-9 rounded-xl sm:rounded-lg px-4"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="schedule-visit-form"
            loading={submitting}
            className="h-11 sm:h-9 flex-1 sm:flex-initial rounded-xl sm:rounded-lg px-4 font-semibold"
          >
            <Calendar className="h-4 w-4" />
            <span>Request Viewing</span>
          </Button>
        </div>
      }
    >
      <form id="schedule-visit-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-edge bg-inset px-3.5 py-2.5 text-xs space-y-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-fg truncate">{property.name}</p>
            {selectedRoom && (
              <span className="shrink-0 font-semibold text-accent tabular-nums">
                {formatRoomLabel(selectedRoom.room_number)} · {formatCompactCurrency(selectedRoom.rent)}/mo
              </span>
            )}
          </div>
          <p className="text-muted">{property.address}</p>
        </div>

        <p className="text-xs text-fg-soft leading-relaxed">
          Free in-person inspection with management. No account needed, and requesting a visit will
          not lock or charge you for the room.
        </p>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-danger-border bg-danger-bg px-3 py-2.5 text-xs font-medium text-danger-fg"
          >
            {error}
          </div>
        )}

        {!selectedRoom && availableRooms.length > 0 && (
          <Select
            id="visitRoom"
            label="Room to inspect (optional)"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="h-11 sm:h-9"
          >
            <option value="">Any available unit in this building</option>
            {availableRooms.map((r) => (
              <option key={r.id} value={r.id}>
                {formatRoomLabel(r.room_number)} — {formatCompactCurrency(r.rent)}/mo
                {r.is_available ? " (Available)" : ` (${r.status})`}
              </option>
            ))}
          </Select>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            id="visitorName"
            label="Full name"
            placeholder="e.g. Maria Clara"
            autoComplete="name"
            enterKeyHint="next"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 sm:h-9"
            required
          />
          <Input
            id="visitorPhone"
            label="Mobile number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            placeholder="0917-123-4567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 sm:h-9"
            required
          />
        </div>

        <Input
          id="visitorEmail"
          label="Email address (optional)"
          type="email"
          inputMode="email"
          autoComplete="email"
          enterKeyHint="next"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 sm:h-9"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Input
            id="visitDate"
            label="Preferred date"
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="h-11 sm:h-9"
          />
          <Select
            id="visitTime"
            label="Preferred time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value as PreferredVisitTime | "")}
            className="h-11 sm:h-9"
          >
            <option value="morning">Morning (9:00 AM – 12:00 PM)</option>
            <option value="afternoon">Afternoon (1:00 PM – 5:00 PM)</option>
            <option value="evening">Early Evening (5:00 PM – 7:00 PM)</option>
          </Select>
        </div>

        <Textarea
          id="visitMessage"
          label="Questions or notes (optional)"
          rows={3}
          placeholder="e.g. Target move-in date, parking, or sub-meter questions..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </form>
    </Modal>
  );
}
