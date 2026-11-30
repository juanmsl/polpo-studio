import { Typography } from 'polpo/components';
import { useEffect, useId, useState } from 'react';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router';

import { ConvergingLines } from '@/components/lines/converging-lines';
import { LineBackground } from '@/components/lines/line-background';
import { buttonClasses } from '@/components/ui/button-styles';
import { SectionLabel } from '@/components/ui/section-label';
import { getComboIndex, PACKAGE_PARAM } from '@/content/services';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';
import { sendIdea } from '@/lib/send-idea';
import { getPath } from '@/routes/paths';

type IdeaForm = {
  name: string;
  company: string;
  project: string;
  budget: string;
  launch: string;
  email: string;
  website: string;
  /** Authorization of the data policy (Ley 1581): required to send. */
  privacy: boolean;
};

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const fieldClasses = (hasValue: boolean, hasError: boolean) =>
  cn(
    'w-auto min-w-[6ch] max-w-full bg-transparent px-1 pb-1 text-header4 leading-7 outline-none [field-sizing:content]',
    'placeholder:text-foreground-soft disabled:opacity-60',
    hasError
      ? 'border-b-2 border-error text-error'
      : hasValue
        ? 'border-b-2 border-accent-ui text-foreground'
        : 'border-b border-border text-foreground',
  );

type SentenceSelectProps = {
  registration: UseFormRegisterReturn;
  label: string;
  placeholder: string;
  options: Array<string>;
  value: string;
  hasError: boolean;
  disabled: boolean;
  errorId?: string;
};

/** Inline select inside the sentence, with the ▾ from the design. */
const SentenceSelect = ({
  registration,
  label,
  placeholder,
  options,
  value,
  hasError,
  disabled,
  errorId,
}: SentenceSelectProps) => (
  <span className='relative inline-flex items-center'>
    <select
      {...registration}
      aria-label={label}
      aria-invalid={hasError || undefined}
      aria-describedby={errorId}
      disabled={disabled}
      className={cn(
        fieldClasses(value !== '', hasError),
        'cursor-pointer appearance-none pr-6',
        !value && 'text-foreground-soft',
      )}
    >
      <option value=''>{placeholder}</option>
      {options.map(option => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <span aria-hidden className='pointer-events-none absolute right-1 font-code text-code text-accent-text'>
      ▾
    </span>
  </span>
);

type ContactSectionProps = {
  /** "section": 05 · Contacto on the landing. "page": the contact page (h1, intro and next steps). */
  variant?: 'section' | 'page';
};

/** 05 · Contacto: "complete the sentence" form and direct contact. Also the body of the contact page. */
export const ContactSection = ({ variant = 'section' }: ContactSectionProps) => {
  const isPage = variant === 'page';
  const { t, i18n } = useTranslation();
  const { language } = useLanguage();
  const titleId = useId();
  const errorId = useId();
  const ref = useReveal<HTMLDivElement>();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<Status>('idle');
  const [reference, setReference] = useState('');
  const projectOptions = t('contactSection.projectOptions', { returnObjects: true }) as Array<string>;
  const budgetOptions = t('contactSection.budgetOptions', { returnObjects: true }) as Array<string>;
  const launchOptions = t('contactSection.launchOptions', { returnObjects: true }) as Array<string>;
  const sectionId = t('contactSection.id');
  // The idea comes from the banner terminal (?idea=…) or a frequent combination (?paquete=… / ?package=…).
  const comboIndex = getComboIndex(searchParams.get(PACKAGE_PARAM.es) ?? searchParams.get(PACKAGE_PARAM.en));
  const comboIdeas = t('servicesPage.combos', { returnObjects: true });
  const ideaFromBanner = searchParams.get('idea')?.trim() || (comboIdeas[comboIndex]?.idea ?? '');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    formState: { errors, isSubmitted },
  } = useForm<IdeaForm>({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      company: '',
      project: '',
      budget: '',
      launch: '',
      email: '',
      website: '',
      privacy: false,
    },
  });
  const values = watch();
  const isSending = status === 'sending';
  const allProjectOptions =
    ideaFromBanner && !projectOptions.includes(ideaFromBanner) ? [ideaFromBanner, ...projectOptions] : projectOptions;

  // The banner terminal or a combination sends the visitor here: prefill and scroll.
  useEffect(() => {
    if (ideaFromBanner) {
      setValue('project', ideaFromBanner);
    }

    if (location.hash === `#${sectionId}`) {
      document.getElementById(sectionId)?.scrollIntoView({ block: 'start' });
    }
  }, [ideaFromBanner, location.hash, sectionId, setValue]);

  const onSubmit = handleSubmit(async data => {
    const form = t('contactSection.form', { returnObjects: true });
    const sentence = [
      `${form.hello} ${data.name}${data.company ? ` ${form.from} ${data.company}` : ''}.`,
      `${form.want} ${data.project}${data.budget ? ` ${form.budget} ${data.budget}` : ''}${data.launch ? ` ${form.launch} ${data.launch}` : ''}.`,
      `${form.writeMe} ${data.email}.`,
    ].join(' ');

    setStatus('sending');

    try {
      const { privacy: _privacy, ...fields } = data;

      // The checkbox is required, so reaching here means it was accepted now.
      await sendIdea({ ...fields, language: i18n.language, sentence, privacyAcceptedAt: new Date().toISOString() });
      setReference(String(Math.floor(1000 + Math.random() * 9000)).padStart(4, '0'));
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  });

  const emailError = errors.email?.message;
  const hasErrors = isSubmitted && Object.keys(errors).length > 0;
  const firstName = getValues('name').trim().split(' ')[0];

  return (
    <section
      id={sectionId}
      aria-labelledby={titleId}
      className={cn(
        'relative isolate scroll-mt-20 overflow-hidden px-(--page-gutter) pb-20 lg:px-24 lg:pb-36',
        isPage ? 'pt-28 lg:pt-40' : 'pt-[4.5rem] lg:pt-[7.5rem]',
      )}
    >
      {isPage ? (
        <div aria-hidden className='absolute inset-x-0 top-0 -z-10 hidden h-[26rem] lg:block'>
          <LineBackground mode='field' className='opacity-80' />
        </div>
      ) : (
        <LineBackground mode='field' className='-z-10 hidden opacity-55 lg:block' />
      )}

      <div ref={ref} data-reveal>
        <div className='reveal flex flex-col gap-4' style={revealIndex(0)}>
          <SectionLabel>{isPage ? t('contactSection.pageLabel') : t('contactSection.label')}</SectionLabel>
          <Typography variant='hero' as={isPage ? 'h1' : 'h2'} id={titleId} noPadding className='m-0'>
            <span className='block'>{t('contactSection.titleStart')}</span>
            <span className='block text-accent-text'>{t('contactSection.titleAccent')}</span>
          </Typography>
          {isPage && (
            <Typography
              variant='body'
              as='p'
              noPadding
              className='m-0 max-w-[30rem] text-foreground-soft lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
            >
              {t('contactSection.pageIntro')}
            </Typography>
          )}
        </div>

        <div className='mt-8 flex flex-col gap-12 lg:mt-16 lg:flex-row lg:items-start'>
          <div
            className={cn(
              'reveal w-full rounded-[1.25rem] border bg-surface px-5 pt-7 pb-8 lg:max-w-[40rem] lg:rounded-xl lg:px-10 lg:pt-9 lg:pb-10',
              hasErrors && status !== 'sent' ? 'border-error' : 'border-border',
            )}
            style={revealIndex(1)}
          >
            {status === 'sent' ? (
              <div className='flex flex-col gap-3' role='status'>
                <ConvergingLines className='mb-2 h-auto max-h-[12.5rem]' />
                <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text uppercase'>
                  {t('contactSection.sent.ref', { ref: reference })}
                </p>
                <h3 className='m-0 text-header2 leading-(--text-header2--line-height) font-semibold tracking-[-0.02em]'>
                  {t('contactSection.sent.title', { name: firstName })}
                </h3>
                <p className='m-0 text-body leading-(--text-body--line-height) text-foreground-soft lg:text-header4 lg:leading-(--text-header4--line-height)'>
                  {t('contactSection.sent.body', { email: getValues('email') })}
                </p>
                <div className='flex flex-col gap-4 pt-3 sm:flex-row sm:items-center'>
                  <Link to={getPath('projects', language)} className={buttonClasses('secondary')}>
                    {t('contactSection.sent.projects')}
                    <span aria-hidden>→</span>
                  </Link>
                  <Link to={getPath('home', language)} className={buttonClasses('text')}>
                    {t('contactSection.sent.home')}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={onSubmit}
                aria-describedby={hasErrors ? errorId : undefined}
                className='flex flex-col gap-2.5'
              >
                <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'>
                  {t('contactSection.formLabel')}
                </p>

                {/* Honeypot for bots: hidden from people and assistive technology. */}
                <input
                  {...register('website')}
                  type='text'
                  tabIndex={-1}
                  autoComplete='off'
                  aria-hidden
                  className='hidden'
                />

                {(hasErrors || status === 'failed') && (
                  <p
                    id={errorId}
                    role='alert'
                    className='m-0 my-1.5 flex w-fit items-center gap-2.5 rounded-sm border border-error bg-error/10 px-3 py-2 text-label text-foreground'
                  >
                    <span aria-hidden className='font-semibold text-error'>
                      !
                    </span>
                    {status === 'failed' ? t('contactSection.errors.send') : t('contactSection.errors.summary')}
                  </p>
                )}

                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.hello')}</span>
                  <input
                    {...register('name', {
                      required: t('contactSection.errors.name'),
                      validate: value => value.trim() !== '' || t('contactSection.errors.name'),
                    })}
                    aria-label={t('contactSection.form.nameLabel')}
                    aria-invalid={Boolean(errors.name) || undefined}
                    placeholder={t('contactSection.form.namePlaceholder')}
                    autoComplete='name'
                    disabled={isSending}
                    className={fieldClasses(values.name !== '', Boolean(errors.name))}
                  />
                </div>
                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.from')}</span>
                  <input
                    {...register('company')}
                    aria-label={t('contactSection.form.companyLabel')}
                    placeholder={t('contactSection.form.companyPlaceholder')}
                    autoComplete='organization'
                    disabled={isSending}
                    className={fieldClasses(values.company !== '', false)}
                  />
                  <span>.</span>
                </div>
                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.want')}</span>
                  <SentenceSelect
                    registration={register('project', { required: t('contactSection.errors.project') })}
                    label={t('contactSection.form.projectLabel')}
                    placeholder={t('contactSection.form.projectPlaceholder')}
                    options={allProjectOptions}
                    value={values.project}
                    hasError={Boolean(errors.project)}
                    disabled={isSending}
                  />
                </div>
                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.budget')}</span>
                  <SentenceSelect
                    registration={register('budget')}
                    label={t('contactSection.form.budgetLabel')}
                    placeholder={t('contactSection.form.budgetPlaceholder')}
                    options={budgetOptions}
                    value={values.budget}
                    hasError={false}
                    disabled={isSending}
                  />
                </div>
                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.launch')}</span>
                  <SentenceSelect
                    registration={register('launch')}
                    label={t('contactSection.form.launchLabel')}
                    placeholder={t('contactSection.form.launchPlaceholder')}
                    options={launchOptions}
                    value={values.launch}
                    hasError={false}
                    disabled={isSending}
                  />
                  <span>.</span>
                </div>
                <div className='flex flex-wrap items-end gap-x-1 gap-y-2 text-header4 leading-7'>
                  <span>{t('contactSection.form.writeMe')}</span>
                  <input
                    {...register('email', {
                      validate: value => {
                        const email = value.trim();

                        if (!email) {
                          return t('contactSection.errors.emailMissing');
                        }

                        if (!email.includes('@')) {
                          return t('contactSection.errors.emailAt');
                        }

                        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || t('contactSection.errors.emailInvalid');
                      },
                    })}
                    type='email'
                    inputMode='email'
                    aria-label={t('contactSection.form.emailLabel')}
                    aria-invalid={Boolean(errors.email) || undefined}
                    aria-describedby={emailError ? `${errorId}-email` : undefined}
                    placeholder={t('contactSection.form.emailPlaceholder')}
                    autoComplete='email'
                    disabled={isSending}
                    className={fieldClasses(values.email !== '', Boolean(errors.email))}
                  />
                  <span>.</span>
                </div>

                {[errors.name?.message, errors.project?.message].filter(Boolean).map(message => (
                  <p key={message} className='m-0 font-code text-small leading-4 tracking-[0.06em] text-error'>
                    {message}
                  </p>
                ))}
                {emailError && (
                  <p
                    id={`${errorId}-email`}
                    className='m-0 font-code text-small leading-4 tracking-[0.06em] text-error'
                  >
                    {emailError}
                  </p>
                )}

                <div className='flex flex-col gap-1 pt-3'>
                  <label className='flex min-h-11 cursor-pointer items-center gap-2.5 self-start text-[0.8125rem] leading-5 text-foreground-soft'>
                    <input
                      {...register('privacy', { required: t('contactSection.errors.privacy') })}
                      type='checkbox'
                      aria-invalid={Boolean(errors.privacy) || undefined}
                      aria-describedby={errors.privacy ? `${errorId}-privacy` : undefined}
                      disabled={isSending}
                      className='consent-checkbox'
                    />
                    <span>
                      {t('contactSection.privacy.before')}
                      <Link
                        to={getPath('privacy', language)}
                        className='text-foreground underline underline-offset-2 hover:text-accent-text'
                      >
                        {t('contactSection.privacy.link')}
                      </Link>
                      {t('contactSection.privacy.after')}
                    </span>
                  </label>
                  {errors.privacy?.message && (
                    <p
                      id={`${errorId}-privacy`}
                      className='m-0 font-code text-small leading-4 tracking-[0.06em] text-error'
                    >
                      {errors.privacy.message}
                    </p>
                  )}
                </div>

                <div className='flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-5'>
                  <button
                    type='submit'
                    disabled={isSending}
                    className={buttonClasses('primary', 'disabled:hover:bg-accent-ui')}
                  >
                    {isSending ? (
                      <>
                        <span
                          aria-hidden
                          className='size-4 animate-spin rounded-pill border-2 border-on-accent/40 border-t-on-accent motion-reduce:animate-none'
                        />
                        {t('contactSection.sending')}
                      </>
                    ) : (
                      <>
                        {t('contactSection.submit')}
                        <span aria-hidden>→</span>
                      </>
                    )}
                  </button>
                  <p
                    aria-live='polite'
                    className='m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft'
                  >
                    {isSending ? t('contactSection.sendingNote') : t('contactSection.responseTime')}
                  </p>
                </div>

                <div className={cn('hidden flex-wrap items-center gap-2 pt-1', !isPage && 'lg:flex')}>
                  <span className='font-code text-small leading-4 tracking-[0.06em] text-foreground-soft'>
                    {t('contactSection.form.optionsLabel')}
                  </span>
                  {projectOptions.map(option => (
                    <button
                      key={option}
                      type='button'
                      aria-pressed={values.project === option}
                      disabled={isSending}
                      onClick={() => setValue('project', option, { shouldValidate: isSubmitted })}
                      className={cn(
                        'flex rounded-pill border px-3 py-1.5 font-code text-small leading-4 transition-colors duration-(--duration-fast)',
                        values.project === option
                          ? 'border-accent-ui/70 bg-accent-ui/14 text-accent-text'
                          : 'border-border text-foreground-soft hover:text-foreground',
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </form>
            )}
          </div>

          <div className='reveal flex flex-col gap-6 lg:pt-3' style={revealIndex(2)}>
            <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
              {t('contactSection.direct.title')}
            </h3>
            <dl className='m-0 flex flex-col gap-6'>
              {(
                [
                  ['emailLabel', 'email', `mailto:${t('contactSection.direct.email')}`],
                  [
                    'whatsappLabel',
                    'whatsapp',
                    `https://wa.me/${t('contactSection.direct.whatsapp').replace(/\D/g, '')}`,
                  ],
                  ['locationLabel', 'location', null],
                ] as const
              ).map(([labelKey, valueKey, href]) => (
                <div key={valueKey} className='flex flex-col gap-1.5'>
                  <dt className='font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'>
                    {t(`contactSection.direct.${labelKey}`)}
                  </dt>
                  <dd className='m-0 text-header4 leading-7'>
                    {href ? (
                      <a href={href} className='transition-colors duration-(--duration-fast) hover:text-accent-text'>
                        {t(`contactSection.direct.${valueKey}`)}
                      </a>
                    ) : (
                      t(`contactSection.direct.${valueKey}`)
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={`mailto:${t('contactSection.direct.email')}`}
              className={buttonClasses('secondary', 'w-full sm:w-fit')}
            >
              {t('contactSection.direct.call')}
              <span aria-hidden>→</span>
            </a>
            {isPage && (
              <div className='flex flex-col gap-3 rounded-lg border border-border bg-surface px-5 py-5'>
                <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text uppercase'>
                  {t('contactSection.next.title')}
                </p>
                <ol className='flex flex-col gap-3'>
                  {t('contactSection.next.steps', { returnObjects: true }).map((step, index) => (
                    <li key={step} className='flex items-center gap-3 text-label leading-[1.375rem]'>
                      <span
                        aria-hidden
                        className='flex size-6 shrink-0 items-center justify-center rounded-pill border border-accent-ui/70 font-code text-[0.6875rem] text-accent-text'
                      >
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <p className='m-0 flex items-center gap-2.5 font-code text-small leading-4 tracking-[0.06em] text-accent-text'>
              <span aria-hidden className='size-2 rounded-pill bg-accent-ui' />
              {t('contactSection.direct.available')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
