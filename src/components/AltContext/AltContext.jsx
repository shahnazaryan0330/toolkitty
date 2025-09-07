import './AltContext.css'
import { Hash } from 'lucide-react'

function AltContext({ desc, tags }) {
    return (
        <div className='AltContext'>
            <div className="AltContext-blur"></div>
            <div className="AltContext-inner">
                <h2>{desc}</h2>
                <div>
                    {tags.map((item, index) => {
                        return <span className='tag' key={index}>
                            {<Hash stroke='var(--primary)' size={14} />}
                            {item}
                        </span>
                    })}
                </div>
            </div>
        </div>
    )
}

export default AltContext