'use client';

import { useActionState, useEffect, useRef } from 'react';
import { requestDesign, type FormState } from '@/app/actions';
import { track } from '@/lib/track';

const initial: FormState = { status: 'idle' };

const BUDGETS = ['Not sure yet', 'Under US$5,000', 'US$5,000–15,000', 'US$15,000–50,000', 'Over US$50,000'];

/** "Request a system design" on a solution page: venue, size and budget, sent to the contact messages. */
export default function DesignRequestForm({ venue, packages }: { venue: string; packages: string[] }) {
  const [state, action, pending] = useActionState(requestDesign, initial);
  const mounted = useRef(0);
  const elapsed = useRef<HTMLInputElement>(null);

  useEffect(() => {
    mounted.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === 'ok' && state.stored) {
      track('generate_lead', { form: 'design_request', venue }, { name: 'Lead', params: { content_name: `System design: ${venue}` } });
    }
  }, [state, venue]);

  if (state.status === 'ok') {
    return (
      <div className="notice notice--ok" role="status">
        <strong>Thank you.</strong> Your request has been sent; our team will get back to you with a proposal or a few questions.
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.errors ?? {};
  const text = (name: string, label: string, type: string, required: boolean, autoComplete?: string, placeholder?: string) => (
    <div className={`field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`d-${name}`}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={`d-${name}`}
        type={type}
        name={name}
        defaultValue={values[name] ?? ''}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `de-${name}` : undefined}
      />
      {errors[name] && (
        <p className="field__error" id={`de-${name}`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <>
      {state.status === 'error' && state.message && (
        <div className="notice notice--error" role="alert">
          {state.message}
        </div>
      )}
      <form
        action={action}
        noValidate
        onSubmit={() => {
          if (elapsed.current) elapsed.current.value = String(Date.now() - mounted.current);
        }}
      >
        <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <input ref={elapsed} type="hidden" name="elapsed" defaultValue="" />
        <input type="hidden" name="venue" value={venue} />
        <div className="field-row">
          {text('name', 'Name', 'text', true, 'name')}
          {text('email', 'Email', 'email', true, 'email')}
        </div>
        <div className="field-row">
          {text('company', 'Company / venue name', 'text', false, 'organization')}
          {text('phone', 'Phone', 'tel', false, 'tel')}
        </div>
        <div className="field-row">
          {text('area', 'Floor area or audience', 'text', true, undefined, 'e.g. 120 m², 2 rooms')}
          <div className="field">
            <label htmlFor="d-budget">Budget</label>
            <select id="d-budget" name="budget" defaultValue={values.budget ?? BUDGETS[0]}>
              {BUDGETS.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="d-message">About the project</label>
          <textarea
            id="d-message"
            name="message"
            rows={5}
            defaultValue={values.message ?? ''}
            placeholder={`Ceiling height, number of zones, music or speech, opening date${packages.length ? `, or which package (${packages.join(', ')}) is closest` : ''}…`}
          />
        </div>
        <button className="btn btn--dark btn--wide" type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Request a system design'}
        </button>
      </form>
    </>
  );
}
