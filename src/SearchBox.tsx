import { useLanguage } from "./LanguageContext";

type SearchBoxProps = {
    search: string;
    onChange: (s: string) => void
}

export default function SearchBox({search, onChange}: SearchBoxProps) {
    const {terms} = useLanguage()
    return (
        <label>
            {terms.searchLabel}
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