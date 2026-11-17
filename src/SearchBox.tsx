
type SearchBoxProps = {
    search: string;
    onChange: (s: string) => void
}

export default function SearchBox({search, onChange}: SearchBoxProps) {
    return (
        <label>
            Search by name or creator
            <input 
                type="search" 
                value={search}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e)=>{ 
                    if (e.key==='Escape') {
                        onChange('');
                    }
                }}
            />
        </label>
    )
}