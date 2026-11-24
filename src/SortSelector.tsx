import type { SortKeys } from "./data/artworks-types"
import { useLanguage } from "./language/LanguageContext"

type SortSelectorProps = {
    orders: SortKeys[],
    onChange: (s: SortKeys) => void,
}

export default function SortSelector({orders, onChange}: SortSelectorProps) {
    const {ui, term} = useLanguage()
    return (
        <label>
            {ui.sortLabel}
            <select name="sort-by" id="" onChange={(e)=>onChange(e.currentTarget.value as SortKeys)}>
                {orders.map((o) => {
                    return <option value={o} key={o}>{term(o)}</option>
                    })}
            </select>
        </label>
    )
}