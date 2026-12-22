import React from 'react'
import ContentRenderer from '@/components/ContentRenderer'
import Reveal from '@/components/Reveal'
import Icon from '@/components/Icon'
import TextureCard from '@/components/cult/TextureCard'

const Services01 = ({ main = {}, services = [] }) => (
  <div className="mx-auto my-auto p-3 md:p-6 lg:p-12">
    <div className="grid items-start gap-6 md:grid-cols-3 md:gap-8">
      <Reveal
        animation="fade-in slide-in-right"
        className="prose prose-invert col-span-1 row-span-2 mb-6 md:m-0"
        delay={200}
      >
        <ContentRenderer source={main} />
      </Reveal>
      {services?.map((item, i) => (
        <Reveal animation="fade-in zoom-in" delay={(i % 2) * 100} key={i}>
          <TextureCard contentClassName="p-6 md:p-8">
            {item.icon && (
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-alpha-300 via-alpha to-beta shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)]">
                <Icon {...item.icon} className="h-9 w-9 fill-omega-900" />
              </div>
            )}
            <h4 className="mb-4 text-omega-100">{item.title}</h4>
            <div className="prose prose-invert">
              <ContentRenderer source={item} />
            </div>
          </TextureCard>
        </Reveal>
      ))}
    </div>
  </div>
)

export default Services01
