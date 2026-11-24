import { useLanguage } from "./language/LanguageContext"

type TypeSelectorProps = {
  types: string[],
  selected: string,
  onChange: (s: string) => void,
}


export default function TypeSelector({types, onChange}: TypeSelectorProps) {
  const {ui, term, language} = useLanguage();
  const sortedTypes = types.toSorted((a, b) => term(a).localeCompare(term(b),language))
  return (
    <label>
      {ui.typeLabel}
      <select name="types" onChange={(e) => onChange(e.target.value)}>
        <option value='All types'>{ui.allTypes}</option>
        {sortedTypes.map((t) => {
          return (
            <option value={t} key={t}>{term(t)}</option>
          )
        })}
      </select>
    </label>
  )
}