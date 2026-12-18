import React from 'react'
import Image from 'next/image'
import { impacts } from '@/data/impacts'
import { assetPath } from '@/lib/assetPath'
import { impactsSectionVisible } from '@/lib/section-visibility'
import { isPending, mailtoHref, publishedPhone, siteConfig } from '@/lib/site.config'
import PendingNote from '@/components/ui/PendingNote'

const formatImpactDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

const Impacts = () => {
  if (!impactsSectionVisible()) return null

  const recentImpacts = impacts.slice(0, 3)
  const email = siteConfig.contactEmail.trim()
  const phone = publishedPhone()
  const emailPending = isPending('email')
  const phonePending = isPending('phone')

  return (
    <section id="impacts" aria-labelledby="impacts-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h2
          id="impacts-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Our Impact
        </h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <aside aria-labelledby="impact-archive-heading">
            <h3
              id="impact-archive-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              All Updates
            </h3>
            <ol className="space-y-5">
              {impacts.map((impact, index) => {
                const heading = (
                  <>
                    <time
                      dateTime={impact.date}
                      className="mb-1 block text-sm text-gray-600 lato-font"
                    >
                      {formatImpactDate(impact.date)}
                    </time>
                    <h4 className="text-base font-semibold leading-snug lato-font">
                      {impact.title}
                    </h4>
                  </>
                )
                return (
                  <li
                    key={`${impact.date}-${impact.title}`}
                    className="border-b border-gray-200 pb-4"
                  >
                    {/*
                      Only the newest three posts appear under Recent Updates, so
                      older posts open here instead; otherwise their text would
                      not be on the page at all.
                    */}
                    {index < recentImpacts.length ? (
                      heading
                    ) : (
                      <details>
                        <summary className="cursor-pointer">{heading}</summary>
                        <p className="mt-2 whitespace-pre-line text-[1rem] leading-[150%] lato-font">
                          {impact.description}
                        </p>
                      </details>
                    )}
                  </li>
                )
              })}
            </ol>
          </aside>

          <div aria-labelledby="recent-impacts-heading">
            <h3
              id="recent-impacts-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              Recent Updates
            </h3>
            <div className="space-y-6">
              {recentImpacts.map((impact) => (
                <article
                  key={`${impact.date}-${impact.title}`}
                  className="rounded-lg border border-[#D20B39]/30 bg-white p-6 shadow-sm sm:p-8"
                >
                  <details className="group">
                    <summary className="relative cursor-pointer list-none pr-10 [&::-webkit-details-marker]:hidden">
                      <time
                        dateTime={impact.date}
                        className="mb-2 block text-sm text-gray-600 lato-font"
                      >
                        {formatImpactDate(impact.date)}
                      </time>
                      <h4 className="text-[1.375rem] font-bold leading-snug lato-font">
                        {impact.title}
                      </h4>
                      <span
                        className="absolute right-0 top-1 flex h-6 w-6 items-center justify-center"
                        aria-hidden="true"
                      >
                        <Image
                          src={assetPath('/Svgs/down-arrow.svg')}
                          alt=""
                          width={42}
                          height={19}
                          className="group-open:hidden"
                        />
                        <Image
                          src={assetPath('/Svgs/up-arrow.svg')}
                          alt=""
                          width={42}
                          height={17}
                          className="hidden group-open:block"
                        />
                      </span>
                    </summary>
                    <div className="mt-4">
                      <p className="whitespace-pre-line text-[1.0625rem] leading-[150%] lato-font">
                        {impact.description}
                      </p>
                      <footer className="mt-5 border-t border-gray-200 pt-4 text-[1rem] leading-[150%] lato-font">
                        <p>To donate or get involved:</p>
                        {emailPending ? (
                          <div>
                            <p>Email:</p>
                            <PendingNote />
                          </div>
                        ) : (
                          email && (
                            <p>
                              Email:{' '}
                              <a href={mailtoHref()} className="text-primary underline">
                                {email}
                              </a>
                            </p>
                          )
                        )}
                        {phonePending ? (
                          <div>
                            <p>Call or Text:</p>
                            <PendingNote />
                          </div>
                        ) : (
                          phone && (
                            <p>
                              Call or Text:{' '}
                              <a href={`tel:${phone.tel}`} className="text-primary underline">
                                {phone.display}
                              </a>{' '}
                              (
                              <a href={`sms:${phone.tel}`} className="text-primary underline">
                                send a text
                              </a>
                              )
                            </p>
                          )
                        )}
                      </footer>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[80px] w-[95%] border border-primary"></div>
    </section>
  )
}

export default Impacts
