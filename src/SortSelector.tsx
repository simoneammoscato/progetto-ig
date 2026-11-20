import type { SortKeys } from "./Gallery"
import { useLanguage } from "./LanguageContext"

type SortSelectorProps = {
    orders: SortKeys[],
    onChange: (s: SortKeys) => void,
}

export default function SortSelector({orders, onChange}: SortSelectorProps) {
    const {terms} = useLanguage()
    return (
        <label>
            {terms.sortLabel}
            <select name="sort-by" id="" onChange={(e)=>onChange(e.currentTarget.value as SortKeys)}>
                {orders.map((o) => {
                    return <option value={o} key={o}>{o}</option>
                    })}
            </select>
        </label>
    )
}