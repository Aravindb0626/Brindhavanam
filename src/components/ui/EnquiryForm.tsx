"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, Check, Copy, MessageCircle } from "lucide-react";
import { branchesData } from "@/data/branches";
import { roomsData } from "@/data/rooms";
import { trackConversionEvent } from "@/lib/analytics";
import {
  buildWhatsAppEnquiryText,
  buildWhatsAppUrl,
  resolveWhatsAppNumber,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import type { BranchId, RoomSharingSlug } from "@/types";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+?91[\s-]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number."
    ),
  preferredBranch: z.string().min(1, "Please select a preferred branch."),
  roomType: z.string().min(1, "Please select a room configuration."),
  movingDate: z.string().min(1, "Please choose an expected moving date."),
  message: z
    .string()
    .max(500, "Additional message must be 500 characters or fewer.")
    .optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultBranchId?: BranchId;
  defaultRoomTypeId?: RoomSharingSlug;
  compact?: boolean;
  className?: string;
}

export function EnquiryForm({
  defaultBranchId,
  defaultRoomTypeId,
  compact = false,
  className,
}: EnquiryFormProps) {
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const initialBranch = defaultBranchId || branchesData[0].id;
  const initialRoom = defaultRoomTypeId || roomsData[0].id;

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      preferredBranch: initialBranch,
      roomType: initialRoom,
      movingDate: "",
      message: "",
    },
  });

  // Sync optional ?branch=, ?room=, and ?date= query parameters safely on client
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qBranch = params.get("branch");
    const qRoom = params.get("room");
    const qDate = params.get("date");

    if (
      !defaultBranchId &&
      qBranch &&
      branchesData.some((b) => b.id === qBranch)
    ) {
      setValue("preferredBranch", qBranch);
    }
    if (!defaultRoomTypeId && qRoom && roomsData.some((r) => r.id === qRoom)) {
      setValue("roomType", qRoom);
    }
    if (qDate) {
      setValue("movingDate", qDate);
    }
  }, [defaultBranchId, defaultRoomTypeId, setValue]);

  const selectedBranchId = useWatch({
    control,
    name: "preferredBranch",
  });
  const selectedBranch = useMemo(
    () => branchesData.find((b) => b.id === selectedBranchId),
    [selectedBranchId]
  );

  const whatsappDigits = resolveWhatsAppNumber(selectedBranchId);
  const isWhatsAppConfigured = whatsappDigits.length > 0;

  const onSubmit = (values: EnquiryFormValues) => {
    const branchLabel =
      branchesData.find((b) => b.id === values.preferredBranch)?.name ||
      values.preferredBranch;
    const roomLabel =
      roomsData.find((r) => r.id === values.roomType)?.name || values.roomType;

    const text = buildWhatsAppEnquiryText({
      name: values.name,
      phone: values.phone,
      preferredBranch: branchLabel,
      roomType: roomLabel,
      movingDate: values.movingDate,
      message: values.message,
    });

    setPreparedMessage(text);

    const whatsappUrl = buildWhatsAppUrl(whatsappDigits, text);
    if (!whatsappUrl) {
      return;
    }

    // Track non-PII interaction only
    trackConversionEvent("whatsapp_enquiry_click", {
      source: "enquiry_form",
      branch: values.preferredBranch,
      room_type: values.roomType,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyPreview = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked by browser permissions
    }
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-sand-border bg-surface p-6 md:p-8 shadow-sm",
        className
      )}
    >
      <div className="mb-6">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold">
          Direct Hostel Enquiry
        </span>
        <h3 className="mt-1.5 font-display text-2xl font-semibold text-forest">
          Check Pricing &amp; Availability via WhatsApp
        </h3>
        <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
          Fill in your preferences below to compose a pre-filled WhatsApp enquiry
          message directly for hostel management. No data is stored on any server.
        </p>
      </div>

      {!isWhatsAppConfigured && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-gold/40 bg-ivory px-4 py-3.5 text-sm text-charcoal"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-gold"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-forest">
              WhatsApp contact details are pending configuration
            </p>
            <p className="mt-0.5 text-xs md:text-sm text-charcoal-muted">
              The official WhatsApp number for{" "}
              {selectedBranch ? selectedBranch.shortName : "Brindhavanam Hostel"}{" "}
              has not been added yet. Direct WhatsApp dispatch is currently
              disabled; you can still validate and preview your enquiry message
              below.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
          <div>
            <label
              htmlFor="enquiry-name"
              className="block text-sm font-medium text-charcoal mb-1.5"
            >
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="enquiry-name"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "enquiry-name-error" : undefined}
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
              {...register("name")}
            />
            {errors.name && (
              <p
                id="enquiry-name-error"
                className="mt-1 text-xs text-red-700"
                role="alert"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="block text-sm font-medium text-charcoal mb-1.5"
            >
              Mobile Number <span className="text-red-700">*</span>
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "enquiry-phone-error" : undefined
              }
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
              {...register("phone")}
            />
            {errors.phone && (
              <p
                id="enquiry-phone-error"
                className="mt-1 text-xs text-red-700"
                role="alert"
              >
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
          <div>
            <label
              htmlFor="enquiry-branch"
              className="block text-sm font-medium text-charcoal mb-1.5"
            >
              Preferred Branch <span className="text-red-700">*</span>
            </label>
            <select
              id="enquiry-branch"
              aria-invalid={Boolean(errors.preferredBranch)}
              aria-describedby={
                errors.preferredBranch ? "enquiry-branch-error" : undefined
              }
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
              {...register("preferredBranch")}
            >
              {branchesData.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.shortName} ({branch.accommodationLabel})
                </option>
              ))}
            </select>
            {errors.preferredBranch && (
              <p
                id="enquiry-branch-error"
                className="mt-1 text-xs text-red-700"
                role="alert"
              >
                {errors.preferredBranch.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-room-type"
              className="block text-sm font-medium text-charcoal mb-1.5"
            >
              Room Type <span className="text-red-700">*</span>
            </label>
            <select
              id="enquiry-room-type"
              aria-invalid={Boolean(errors.roomType)}
              aria-describedby={
                errors.roomType ? "enquiry-room-error" : undefined
              }
              className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
              {...register("roomType")}
            >
              {roomsData.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
            {errors.roomType && (
              <p
                id="enquiry-room-error"
                className="mt-1 text-xs text-red-700"
                role="alert"
              >
                {errors.roomType.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-date"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Expected Moving Date <span className="text-red-700">*</span>
          </label>
          <input
            id="enquiry-date"
            type="date"
            aria-invalid={Boolean(errors.movingDate)}
            aria-describedby={
              errors.movingDate ? "enquiry-date-error" : undefined
            }
            className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
            {...register("movingDate")}
          />
          {errors.movingDate && (
            <p
              id="enquiry-date-error"
              className="mt-1 text-xs text-red-700"
              role="alert"
            >
              {errors.movingDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-sm font-medium text-charcoal mb-1.5"
          >
            Additional Message{" "}
            <span className="text-xs font-normal text-charcoal-muted">
              (Optional)
            </span>
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            placeholder="Questions about visit timings, sharing preference, or facilities..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "enquiry-message-error" : undefined
            }
            className="w-full rounded-xl border border-sand-border bg-offwhite px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-forest focus:bg-white focus:outline-none"
            {...register("message")}
          />
          {errors.message && (
            <p
              id="enquiry-message-error"
              className="mt-1 text-xs text-red-700"
              role="alert"
            >
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="pt-2 flex flex-col gap-3">
          {isWhatsAppConfigured ? (
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm md:text-base font-semibold text-offwhite shadow-sm transition-colors hover:bg-forest-dark cursor-pointer"
            >
              <MessageCircle className="h-5 w-5 text-gold-light" aria-hidden="true" />
              <span>Continue to WhatsApp Enquiry</span>
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                disabled
                title="WhatsApp number pending configuration by hostel management"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-sand-border bg-ivory px-5 py-3 text-sm font-semibold text-charcoal-muted cursor-not-allowed"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Dispatch Pending Setup</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/35 bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-ivory cursor-pointer"
              >
                <span>Preview Formatted Enquiry</span>
              </button>
            </div>
          )}

          <p className="text-xs text-charcoal-muted leading-relaxed">
            Note: Clicking enquiry opens WhatsApp with your message draft so you
            can speak directly with hostel management. It does not constitute a
            completed booking or room reservation.
          </p>
        </div>
      </form>

      {preparedMessage && (
        <div className="mt-6 rounded-xl border border-sand-border bg-ivory/70 p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest">
              Prepared Enquiry Message
            </span>
            <button
              type="button"
              onClick={handleCopyPreview}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand-border bg-white px-3 py-1 text-xs font-medium text-forest hover:bg-ivory cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs text-charcoal leading-relaxed">
            {preparedMessage}
          </pre>
        </div>
      )}
    </div>
  );
}
