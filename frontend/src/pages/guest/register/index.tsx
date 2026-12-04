import { Link, useNavigate } from "react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AuthSplitShell, SelectedRoomBanner, useRegister } from "@/components/features/auth";
import { formatCurrency } from "@/lib/formatters";

const SOFT_INPUT_CLASS =
  "h-12 sm:h-11 rounded-xl border-edge/80 bg-inset px-4 text-base sm:text-sm focus:bg-card focus:border-accent";

const SOFT_SELECT_CLASS =
  "h-12 sm:h-11 rounded-xl border-edge/80 bg-inset px-4 pr-9 text-base sm:text-sm focus:bg-card focus:border-accent";

export default function RegisterPage() {
  const navigate = useNavigate();
  const {
    submitted,
    loading,
    error,
    selectedPublicRoom,
    loadingSelectedRoom,
    properties,
    rooms,
    loadingRooms,
    formData,
    setFormData,
    handleSubmit,
  } = useRegister();

  if (submitted) {
    return (
      <AuthSplitShell
        compactMobileHero
        captionTitle="Application received."
        captionBody="Our property manager reviews every application directly and will follow up with your move-in details."
      >
        <div className="space-y-6">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-success-bg text-success-fg ring-1 ring-inset ring-success-border">
            <CheckCircle2 className="h-5 w-5" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-fg">
              Room reserved pending review
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-fg-soft">
              Thank you, <strong className="font-semibold text-fg">{submitted.name}</strong>. Room{" "}
              <strong className="font-semibold text-fg">{submitted.room}</strong>
              {submitted.propertyName ? (
                <>
                  {" "}
                  at <strong className="font-semibold text-fg">{submitted.propertyName}</strong>
                </>
              ) : null}{" "}
              is now reserved under your name while management reviews and approves your account.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/")}
              className="h-12 flex-1 rounded-full text-sm font-medium text-fg"
            >
              Back to listings
            </Button>
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              className="h-12 flex-1 rounded-full text-sm font-semibold"
            >
              Go to sign in
            </Button>
          </div>
        </div>
      </AuthSplitShell>
    );
  }

  const isSubmitDisabled =
    loading ||
    loadingSelectedRoom ||
    (selectedPublicRoom
      ? !selectedPublicRoom.is_available
      : loadingRooms || rooms.length === 0);

  return (
    <AuthSplitShell
      wideForm
      compactMobileHero
      captionTitle="Reserve your chosen room."
      captionBody="Apply directly with management — no broker fees, clear move-in terms, and digital billing from day one."
    >
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-fg">
            Tenant application
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-fg-soft">
            Create your resident account and hold your chosen room while the landlord reviews it.
          </p>
        </div>

        <SelectedRoomBanner room={selectedPublicRoom} loading={loadingSelectedRoom} />

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-danger-border bg-danger-bg px-4 py-3 text-xs sm:text-[13px] font-medium text-danger-fg"
            >
              {error}
            </div>
          )}

          <Input
            id="name"
            label="Full name"
            placeholder="e.g. Juan Dela Cruz"
            autoComplete="name"
            enterKeyHint="next"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={SOFT_INPUT_CLASS}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="email"
              label="Email address"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="juan@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={SOFT_INPUT_CLASS}
              required
            />

            <Input
              id="phone"
              label="Mobile phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              placeholder="0917-123-4567"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={SOFT_INPUT_CLASS}
              required
            />
          </div>

          {!selectedPublicRoom && !loadingSelectedRoom && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                id="property"
                label="Building"
                value={formData.property_id}
                onChange={(e) => setFormData({ ...formData, property_id: e.target.value })}
                className={SOFT_SELECT_CLASS}
              >
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </Select>

              <div className="space-y-1.5">
                <label htmlFor="room" className="block text-sm font-semibold text-fg-soft">
                  Available room
                </label>
                {loadingRooms ? (
                  <div className="h-12 sm:h-11 flex items-center px-4 rounded-xl border border-edge/80 bg-inset text-sm text-muted">
                    Checking available rooms...
                  </div>
                ) : rooms.length > 0 ? (
                  <Select
                    id="room"
                    value={formData.room_number}
                    onChange={(e) => setFormData({ ...formData, room_number: e.target.value })}
                    className={SOFT_SELECT_CLASS}
                    required
                  >
                    {rooms.map((r) => (
                      <option key={r.id} value={r.room_number}>
                        Room {r.room_number} ({formatCurrency(Number(r.rent))}/mo)
                      </option>
                    ))}
                  </Select>
                ) : (
                  <div className="min-h-12 sm:min-h-11 flex items-center rounded-xl border border-danger-border bg-danger-bg px-4 py-2 text-xs font-medium text-danger-fg">
                    No vacant rooms in this building.
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="password"
              label="Create password"
              type="password"
              autoComplete="new-password"
              enterKeyHint="next"
              placeholder="Min. 12 characters"
              helperText="At least 12 characters with letters and numbers"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className={`${SOFT_INPUT_CLASS} pr-11`}
              required
            />

            <Input
              id="confirmPassword"
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              enterKeyHint="done"
              placeholder="Re-enter password"
              value={formData.password_confirmation}
              onChange={(e) =>
                setFormData({ ...formData, password_confirmation: e.target.value })
              }
              className={`${SOFT_INPUT_CLASS} pr-11`}
              required
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              className="h-12 w-full rounded-full text-sm font-semibold active:scale-[0.98] transition-transform duration-150"
              loading={loading}
              disabled={isSubmitDisabled}
            >
              <span>
                {loading
                  ? "Submitting application..."
                  : selectedPublicRoom
                  ? `Reserve & apply for Room ${selectedPublicRoom.room_number}`
                  : rooms.length === 0
                  ? "No rooms available"
                  : "Submit rental application"}
              </span>
              {!loading && (Boolean(selectedPublicRoom) || rooms.length > 0) && (
                <ArrowRight className="h-4 w-4" />
              )}
            </Button>
          </div>
        </form>

        <p className="border-t border-edge pt-5 text-center sm:text-left text-sm text-fg-soft">
          Already have a resident account?{" "}
          <Link
            to="/login"
            className="font-semibold text-fg underline decoration-edge-strong underline-offset-4 hover:decoration-fg transition-colors duration-150"
          >
            Sign in
          </Link>
        </p>
      </div>
    </AuthSplitShell>
  );
}
