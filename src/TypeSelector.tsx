type TypeSelectorProps = {
    types: string[],
    selected: string,
    onChange: (s: string) => void,
}


export default function TypeSelector({types, onChange}: TypeSelectorProps) {
    return (
        <label>
            Type
            <select name="types" onChange={(e) => onChange(e.target.value)}>
                {types.map((t) => {
                    return (
                        <option value={t} key={t}>{t}</option>
                    )
                })}
            </select>
        </label>
    )
}