import type { SortKeys } from "./Gallery"

type SortSelectorProps = {
    orders: SortKeys[],
    onChange: (s: SortKeys) => void,
}

export default function SortSelector({orders, onChange}: SortSelectorProps) {
    return (
        <label>
            Sort by
            <select name="sort-by" id="" onChange={(e)=>onChange(e.currentTarget.value as SortKeys)}>
                {orders.map((o) => {
                    return <option value={o} key={o}>{o}</option>
                    })}
            </select>
        </label>
    )
}