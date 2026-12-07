import type { SortKeys } from "./data/artworks-types"
import { useLanguage } from "./language/LanguageContext"

type SortSelectorProps = {
    orders: SortKeys[],
    selected: SortKeys,
    onChange: (s: SortKeys) => void,
}

export default function SortSelector({orders, selected, onChange}: SortSelectorProps) {
    const {ui, term} = useLanguage()
    return (
        <label>
            {ui.sortLabel}
            <select name="sort-by" value={selected} onChange={(e)=>onChange(e.currentTarget.value as SortKeys)}>
                {orders.map((o) => {
                    return <option value={o} key={o}>{term(o)}</option>
                    })}
            </select>
        </label>
    )
}