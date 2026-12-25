import { motion, useReducedMotion } from 'framer-motion'

export default function StorySection({ profile, siteContent, support }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      id="story"
      className="scroll-mt-28 pt-16 sm:pt-20"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
    >
      <p className="section-kicker">{siteContent?.storyEyebrow || 'Calling'}</p>
      <blockquote className="surface-card mt-6 rounded-[1.6rem] p-6 sm:p-8">
        <p className="font-display text-3xl leading-tight text-heading sm:text-5xl">
          {support?.verse || '“The harvest is plentiful, but the workers are few.”'}
        </p>
        <p className="mt-4 text-sm tracking-[0.12em] text-muted uppercase">
          {support?.verseRef || '(Matthew 9:37)'}
        </p>
      </blockquote>
      <h2 className="mt-10 font-display text-3xl text-heading sm:text-4xl">
        {siteContent?.storyTitle || 'Missionary IT with Companion With The Poor'}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
        {siteContent?.storyBody || profile?.bio}
      </p>
    </motion.section>
  )
}
