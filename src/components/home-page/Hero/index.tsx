import React from 'react'
import Image from 'next/image'
import { assetPath } from '@/lib/assetPath'
import { cardDescription, isSupportingOrgSite, siteConfig } from '@/lib/site.config'
import { anyProgramsSectionVisible } from '@/lib/section-visibility'

const CharityHeroBackground = () => {
  // The strapline is the supporting organization's own positioning; any other
  // site leads with its own description instead.
  const strapline = isSupportingOrgSite()
    ? 'Connecting Students, Professionals, & Businesses with Charities in Need'
    : cardDescription()
  return (
    <section id="hero" className="w-full bg-primary text-white">
      <div className="relative pt-[80px]">
        <div className="relative aspect-[4/1] w-full">
          <Image
            src={assetPath('/Images/StocktonBrainBoostersBanner.jpg')}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto w-[90%] max-w-[1280px]">
            <div className="absolute left-[2.22%] top-0 size-[clamp(8rem,15vw,12rem)] -translate-x-[12.5%] -translate-y-[20.833%] overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-[98.4375%] w-[98.4375%]">
                  <Image
                    src={assetPath('/Images/StocktonBrainBoostersLogoMedium.jpg')}
                    alt={`${siteConfig.name} logo`}
                    fill
                    priority
                    sizes="(max-width: 853px) 120px, (max-width: 1279px) 15vw, 181px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="absolute right-[2.22%] top-0 w-[42%] translate-y-[61.667%] sm:w-[300px] lg:w-[450px]">
              <Image
                src={assetPath('/Images/BrainBoostersLogoText.jpg')}
                alt="Brain Boosters Stockton Missouri"
                width={331}
                height={89}
                sizes="(max-width: 639px) 38vw, (max-width: 1023px) 300px, 450px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-container relative z-10 mx-auto w-[90%] max-w-[1280px] pb-10 pt-32 text-white sm:pt-52 lg:pt-80 lg:px-[20px]">
        <div className="w-full max-w-[760px]">
          <h1 className="text-[3.125rem] lg:text-[3.75rem] font-[500] text-[#FFFFFF] leading-[120%] mb-[20px] faustina-font">
            Welcome to <br /> {siteConfig.name}
          </h1>
          <p className="text-[1.5rem] font-[400] leading-[120%] text-[#FFFFFF] mb-[20px] lato-font">
            {strapline}
          </p>
          <a
            href="#volunteer"
            className="top-[378px] w-[300px] lg:w-[351px] h-[54px] opacity-100 rounded-[27px] px-[32px] py-[18px] flex items-center justify-center gap-[10px] bg-[#FFFFFF] text-primary text-[1.25rem] font-[400] leading-[100%] mb-[10px] whitespace-nowrap lato-font"
          >
            Volunteer
          </a>
          <div className="flex gap-[5px]">
            <a
              href="#donate"
              className="top-[442px] w-[130px] lg:w-[173px] h-[54px] opacity-100 rounded-[27px] px-[32px] py-[18px] flex items-center justify-center gap-[10px] bg-[#FFFFFF] text-primary text-[1.25rem] font-[400] leading-[100%] whitespace-nowrap lato-font"
            >
              Donate
            </a>
            {anyProgramsSectionVisible() && (
              <a
                href="#programs"
                className="top-[442px] w-[173px] h-[54px] opacity-100 rounded-[27px] px-[32px] py-[18px] flex items-center justify-center gap-[10px] bg-[#FFFFFF] text-primary text-[1.25rem] font-[400] leading-[100%] whitespace-nowrap lato-font"
              >
                Our Programs
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CharityHeroBackground
