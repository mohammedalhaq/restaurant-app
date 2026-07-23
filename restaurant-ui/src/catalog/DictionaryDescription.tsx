import dictionary from '../data/dictionary.json'

type DictionaryDescriptionProps = {
  className?: string
  description: string
}

const dictionaryPattern = new RegExp(
  `\\b(${Object.keys(dictionary).join('|')})\\b`,
  'gi',
)

function DictionaryDescription({
  className,
  description,
}: DictionaryDescriptionProps) {
  return (
    <p className={className}>
      {description.split(dictionaryPattern).map((text, index) => {
        const definition =
          dictionary[text.toLocaleLowerCase() as keyof typeof dictionary]

        if (!definition) {
          return text
        }

        return (
          <span
            className="group relative inline-block rounded-sm border-b border-dotted border-teal-700 font-semibold text-teal-800 outline-none transition-colors hover:bg-teal-50 focus-visible:bg-teal-50"
            key={`${text}-${index}`}
            tabIndex={0}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            {text}
            <span
              className="pointer-events-none absolute left-0 top-full z-30 mt-1 hidden w-56 rounded-md bg-slate-950 px-3 py-2 text-left text-xs font-medium leading-5 text-white shadow-lg group-hover:block group-focus-visible:block"
              role="tooltip"
            >
              {definition}
            </span>
          </span>
        )
      })}
    </p>
  )
}

export default DictionaryDescription
