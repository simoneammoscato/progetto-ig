import { useLanguage } from "./language/LanguageContext";

type SearchBoxProps = {
    search: string;
    onChange: (s: string) => void
}

export default function SearchBox({search, onChange}: SearchBoxProps) {
    const {ui} = useLanguage()
    return (
        <label>
            {ui.searchLabel}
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