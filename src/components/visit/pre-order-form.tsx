"use client";

import { type ReactNode, type SubmitEvent, useEffect, useRef, useState } from "react";

import { buttonStyles } from "@/components/ui/button-styles";
import { ContactButton } from "@/components/ui/contact-button";
import { dishes, formatPrice } from "@/data/menu";
import { getContactHref } from "@/lib/contact";
import {
  fieldLabels,
  initialValues,
  MAX_PLATES,
  orderMessage,
  pickupTimes,
  type PreOrderField,
  type PreOrderValues,
  validatePreOrder,
} from "@/lib/pre-order";

import { controlStyles, type FieldStatus, FormField, messageId, SelectChevron } from "./form-field";

const quantities = Array.from({ length: MAX_PLATES }, (_, index) => String(index + 1));

/**
 * Checks the details in the browser only. Nothing is sent, stored or charged:
 * the visitor confirms the order themselves on WhatsApp.
 */
export function PreOrderForm({ id }: { id: string }) {
  const fieldId = (field: PreOrderField) => `${id}-${field}`;
  const [values, setValues] = useState<PreOrderValues>(initialValues);
  const [checked, setChecked] = useState<ReadonlySet<PreOrderField>>(new Set());
  const [attempts, setAttempts] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const summary = useRef<HTMLDivElement>(null);

  const errors = validatePreOrder(values);
  const visibleErrors = (Object.keys(errors) as PreOrderField[]).filter((field) =>
    checked.has(field),
  );
  const showSummary = attempts > 0 && visibleErrors.length > 0;

  // After a failed attempt, take keyboard and screen reader users to the list of problems.
  useEffect(() => {
    if (attempts > 0) summary.current?.focus();
  }, [attempts]);

  function update(field: PreOrderField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function markChecked(field: PreOrderField) {
    if (values[field]) setChecked((current) => new Set(current).add(field));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Object.keys(errors).length === 0) {
      setAccepted(true);
      return;
    }
    setChecked(new Set(Object.keys(values) as PreOrderField[]));
    setAttempts((count) => count + 1);
  }

  if (accepted) return <ThankYou id={id} values={values} onEdit={() => setAccepted(false)} />;

  function textField(field: "name" | "phone") {
    const status: FieldStatus = !checked.has(field) ? "idle" : errors[field] ? "error" : "valid";
    return {
      status,
      message: status === "error" ? errors[field] : status === "valid" ? "Looks good." : undefined,
      control: {
        id: fieldId(field),
        name: field,
        value: values[field],
        required: true,
        "aria-invalid": status === "error",
        "aria-describedby": status === "idle" ? undefined : messageId(fieldId(field)),
        className: controlStyles(status),
        onChange: (event: { target: { value: string } }) => update(field, event.target.value),
        onBlur: () => markChecked(field),
      },
    };
  }

  function select(field: "dishId" | "quantity" | "pickupTime", options: ReactNode) {
    return (
      <FormField id={fieldId(field)} label={fieldLabels[field]}>
        <select
          id={fieldId(field)}
          name={field}
          value={values[field]}
          onChange={(event) => update(field, event.target.value)}
          className={`${controlStyles()} truncate pr-11`}
        >
          {options}
        </select>
        <SelectChevron />
      </FormField>
    );
  }

  const name = textField("name");
  const phone = textField("phone");

  return (
    // method="dialog" does nothing outside a <dialog>, so even before JavaScript loads
    // the browser can't put these details in a URL or send them anywhere.
    <form
      id={id}
      method="dialog"
      noValidate
      aria-labelledby={`${id}-title`}
      onSubmit={handleSubmit}
      className="mt-12 flex flex-col gap-7 bg-warm px-6 py-12 md:px-10 lg:mt-0 lg:w-[calc(var(--u)*536)] lg:min-w-105 lg:rounded-card lg:p-10"
    >
      <h2 id={`${id}-title`} className="type-h2 text-coriander">
        Pre-Order
      </h2>

      {showSummary && (
        <div
          ref={summary}
          role="alert"
          tabIndex={-1}
          className="rounded-card border-2 border-tadka bg-cream p-6"
        >
          <h3 className="type-h3 text-tadka">
            Please check {visibleErrors.length} {visibleErrors.length === 1 ? "field" : "fields"}
          </h3>
          <ul className="mt-2 type-body">
            {visibleErrors.map((field) => (
              <li key={field}>
                <a href={`#${fieldId(field)}`} className="underline underline-offset-4">
                  {fieldLabels[field]}
                </a>
                : {errors[field]}
              </li>
            ))}
          </ul>
        </div>
      )}

      <FormField
        id={fieldId("name")}
        label={fieldLabels.name}
        status={name.status}
        message={name.message}
      >
        <input {...name.control} type="text" autoComplete="name" placeholder="Type your name" />
      </FormField>

      <FormField
        id={fieldId("phone")}
        label={fieldLabels.phone}
        status={phone.status}
        message={phone.message}
      >
        <input
          {...phone.control}
          type="tel"
          autoComplete="tel"
          placeholder="10-digit mobile number"
        />
      </FormField>

      {select(
        "dishId",
        dishes.map((dish) => (
          <option key={dish.id} value={dish.id}>
            {dish.name} – {formatPrice(dish.price)}
          </option>
        )),
      )}

      <div className="grid grid-cols-2 gap-4 lg:gap-6">
        {select(
          "quantity",
          quantities.map((quantity) => <option key={quantity}>{quantity}</option>),
        )}
        {select(
          "pickupTime",
          pickupTimes.map((time) => <option key={time}>{time}</option>),
        )}
      </div>

      <button type="submit" className={buttonStyles("primary", "w-full")}>
        Pre-Order
      </button>
    </form>
  );
}

interface ThankYouProps {
  id: string;
  values: PreOrderValues;
  onEdit: () => void;
}

function ThankYou({ id, values, onEdit }: ThankYouProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const message = orderMessage(values);
  const canOrder = getContactHref("whatsapp", message) !== null;

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <div
      id={id}
      className="mt-12 flex flex-col items-start gap-6 bg-haldi px-6 py-12 md:px-10 lg:mt-0 lg:w-[calc(var(--u)*536)] lg:min-w-105 lg:rounded-card lg:p-10"
    >
      <h2 ref={heading} tabIndex={-1} className="type-h2 text-coriander outline-none">
        Thank you!
      </h2>
      <p className="type-lead">
        Your details look good, but nothing has been sent or charged.
        {canOrder && " To confirm your plate, order on WhatsApp."}
      </p>
      {canOrder && <ContactButton action="whatsapp" label="Order on WhatsApp" message={message} />}
      <button
        type="button"
        onClick={onEdit}
        className="type-label text-coriander underline underline-offset-4"
      >
        Change my details
      </button>
    </div>
  );
}
