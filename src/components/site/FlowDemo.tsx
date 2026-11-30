"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ALLOWED_EXPIRIES,
  flowCopy,
  flowSteps,
  simulateSign,
  validateIntent,
  validatePolicy,
  type FlowExpiry,
  type SignResult,
} from "@/data/flow-demo";

const SIGN_DELAY_MS = 600;

type Status = "idle" | "pending" | "success" | "failure";

type Errors = { intent?: string; cap?: string; expiry?: string };

export function FlowDemo() {
  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState("");
  const [cap, setCap] = useState("");
  const [expiry, setExpiry] = useState<FlowExpiry | "">("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<SignResult | null>(null);
  const intentRef = useRef<HTMLTextAreaElement>(null);
  const capRef = useRef<HTMLInputElement>(null);
  const expiryRef = useRef<HTMLSelectElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    },
    [],
  );

  const pending = status === "pending";

  function reset() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStep(0);
    setIntent("");
    setCap("");
    setExpiry("");
    setErrors({});
    setStatus("idle");
    setResult(null);
    intentRef.current?.focus();
  }

  function goNext() {
    if (step === 0) {
      const error = validateIntent(intent);
      if (error) {
        setErrors({ intent: error });
        intentRef.current?.focus();
        return;
      }
      setErrors({});
      setStep(1);
      return;
    }
    if (step === 1) {
      const next = validatePolicy(cap, expiry);
      if (Object.keys(next).length > 0) {
        setErrors(next);
        if (next.cap) capRef.current?.focus();
        else expiryRef.current?.focus();
        return;
      }
      setErrors({});
      setStep(2);
    }
  }

  function goBack() {
    if (pending || step === 0) return;
    setErrors({});
    setStep(step - 1);
  }

  function sign() {
    if (pending) return;
    setStatus("pending");
    setResult(null);
    const parsedCap = Number(cap);
    let active = true;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      void simulateSign(intent, parsedCap).then((outcome) => {
        if (!active) return;
        setResult(outcome);
        setStatus(outcome.ok ? "success" : "failure");
      });
    }, SIGN_DELAY_MS);
    return () => {
      active = false;
    };
  }

  const row = "border-t border-line py-5 sm:grid sm:grid-cols-12 sm:gap-6";
  const label =
    "mb-2 block font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint sm:mb-0 sm:mt-1.5";
  const field =
    "field w-full border border-line bg-surface px-3 py-2.5 text-[0.9375rem] text-ink placeholder:text-faint focus-visible:border-signal";
  const errText = "mt-2 block font-mono text-[0.6875rem] text-signal";

  return (
    <section id="flow" className="section">
      <div className="wrap">
        <SectionHeader
          index="10"
          label="Flow"
          title={
            <>
              Three steps.
              <br />
              One <span className="serif text-signal">honest signature.</span>
            </>
          }
          note={flowCopy.note}
          mark="flow"
        />

        <div className="mt-10 grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-8">
            <div className="border border-line">
              <ol className="grid grid-cols-3 divide-x divide-line border-b border-line">
              {flowSteps.map((item, index) => {
                const active = index === step;
                return (
                  <li
                    key={item.id}
                    className="px-4 py-4 sm:px-6"
                    aria-current={active ? "step" : undefined}
                  >
                    <span
                      className={`font-mono text-[0.625rem] uppercase tracking-[0.16em] ${
                        active ? "text-signal" : "text-faint"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`ml-2 text-[0.9375rem] ${active ? "text-ink" : "text-muted"}`}
                    >
                      {item.title}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="px-4 py-8 sm:px-6" aria-busy={pending}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
                  Step {step + 1} / {flowSteps.length} · {flowSteps[step].title}
                </h3>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                  Local
                </span>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {flowSteps[step].hint}
              </p>

              {status === "success" && result?.ok ? (
                <div className="mt-8 border border-line bg-surface p-5">
                  <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">
                    {flowCopy.receiptId}
                  </p>
                  <p className="mt-2 font-mono text-lg text-signal">{result.id}</p>
                  <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted">
                    Signed locally. Nothing was sent anywhere.
                  </p>
                  <button type="button" className="btn btn-signal mt-6" onClick={reset}>
                    {flowCopy.signAgain}
                  </button>
                </div>
              ) : null}

              {status !== "success" ? (
                <>
                  {step === 0 ? (
                    <div className="mt-8">
                      <div className={row}>
                        <label htmlFor="flow-intent" className={label}>
                          {flowCopy.intentLabel}
                        </label>
                        <div className="sm:col-span-9">
                          <textarea
                            id="flow-intent"
                            ref={intentRef}
                            rows={3}
                            className={field}
                            placeholder="e.g. Pay 40 credits for a 1 hour image license"
                            value={intent}
                            disabled={pending}
                            aria-invalid={Boolean(errors.intent)}
                            aria-describedby={
                              errors.intent ? "flow-intent-error" : "flow-intent-help"
                            }
                            onChange={(event) => {
                              setIntent(event.target.value);
                              if (errors.intent) setErrors({});
                            }}
                          />
                          {errors.intent ? (
                            <p id="flow-intent-error" className={errText} role="alert">
                              {errors.intent}
                            </p>
                          ) : (
                            <p id="flow-intent-help" className="mt-2 text-[0.8125rem] text-muted">
                              {flowCopy.intentHelp}
                            </p>
                          )}
                        </div>
                    </div>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="mt-8">
                    <div className={row}>
                      <label htmlFor="flow-cap" className={label}>
                        {flowCopy.capLabel}
                      </label>
                      <div className="sm:col-span-9">
                        <input
                          id="flow-cap"
                          ref={capRef}
                          type="number"
                          inputMode="decimal"
                          className={field}
                          placeholder="0"
                          value={cap}
                          disabled={pending}
                          aria-invalid={Boolean(errors.cap)}
                          aria-describedby={errors.cap ? "flow-cap-error" : "flow-cap-help"}
                          onChange={(event) => {
                            setCap(event.target.value);
                            if (errors.cap) setErrors((prev) => ({ ...prev, cap: undefined }));
                          }}
                        />
                        {errors.cap ? (
                          <p id="flow-cap-error" className={errText} role="alert">
                            {errors.cap}
                          </p>
                        ) : (
                          <p id="flow-cap-help" className="mt-2 text-[0.8125rem] text-muted">
                            {flowCopy.capHelp}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={row}>
                      <label htmlFor="flow-expiry" className={label}>
                        {flowCopy.expiryLabel}
                      </label>
                      <div className="sm:col-span-9">
                        <select
                          id="flow-expiry"
                          ref={expiryRef}
                          className={field}
                          value={expiry}
                          disabled={pending}
                          aria-invalid={Boolean(errors.expiry)}
                          aria-describedby={
                            errors.expiry ? "flow-expiry-error" : "flow-expiry-help"
                          }
                          onChange={(event) => {
                            setExpiry(event.target.value as FlowExpiry | "");
                            if (errors.expiry)
                              setErrors((prev) => ({ ...prev, expiry: undefined }));
                          }}
                        >
                          <option value="">Select an expiry</option>
                          {ALLOWED_EXPIRIES.map((value) => (
                            <option key={value} value={value}>
                              {value}
                            </option>
                          ))}
                        </select>
                        {errors.expiry ? (
                          <p id="flow-expiry-error" className={errText} role="alert">
                            {errors.expiry}
                          </p>
                        ) : (
                          <p id="flow-expiry-help" className="mt-2 text-[0.8125rem] text-muted">
                            {flowCopy.expiryHelp}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === 2 ? (
                  <dl className="mt-8 border-t border-line font-mono text-[0.8125rem]">
                    {[
                      [flowCopy.reviewIntent, intent],
                      [flowCopy.reviewCap, cap],
                      [flowCopy.reviewExpiry, expiry],
                    ].map(([key, value]) => (
                      <div key={key} className="flex gap-6 border-b border-line py-4">
                        <dt className="w-28 shrink-0 uppercase tracking-[0.12em] text-faint">
                          {key}
                        </dt>
                        <dd className="break-words text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {status === "failure" && result && !result.ok ? (
                  <div role="alert" className="mt-6 border border-signal p-4">
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-signal">
                      Signing failed
                    </p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">
                      {result.reason}
                    </p>
                    <button
                      type="button"
                      className="btn mt-4"
                      onClick={() => {
                        setStatus("idle");
                        setResult(null);
                        setStep(1);
                      }}
                    >
                      Edit cap
                    </button>
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                  <button
                    type="button"
                    className="btn"
                    onClick={goBack}
                    disabled={pending || step === 0}
                  >
                    Back
                  </button>
                  {step < 2 ? (
                    <button type="button" className="btn btn-signal" onClick={goNext} disabled={pending}>
                      Next
                    </button>
                  ) : (
                    <button type="button" className="btn btn-signal" onClick={sign} disabled={pending}>
                      {pending ? flowCopy.signing : flowCopy.simulate}
                    </button>
                  )}
                  {pending ? (
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
                      {flowCopy.signing}
                    </span>
                  ) : null}
                </div>
              </>
            ) : null}
            </div>
          </div>
          </div>
          <aside className="relative lg:col-span-4">
            <div className="scroll-mark -bottom-4 right-0 size-40" aria-hidden="true" />
            <h3 className="relative font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-faint">
              The three steps
            </h3>
            <ol className="mt-4 border-t border-line">
              {flowSteps.map((item, index) => (
                <li
                  key={item.id}
                  className={`flex gap-4 border-b border-line py-3 ${
                    index === step ? "text-ink" : "text-muted"
                  }`}
                >
                  <span className={`font-mono text-[0.6875rem] ${index === step ? "text-signal" : "text-faint"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.8125rem] leading-relaxed">{item.title}</span>
                </li>
              ))}
            </ol>
            <p className="relative mt-5 font-mono text-[0.6875rem] uppercase leading-relaxed tracking-[0.16em] text-faint">
              {flowCopy.simNote}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
