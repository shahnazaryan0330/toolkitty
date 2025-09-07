'use client'
import Link from "next/link"
import Image from "next/image"
import AltContext from "@/components/AltContext/AltContext"
import { CircleArrowOutUpRight } from 'lucide-react'
import { useState } from "react"

function LinkComponent(props) {
    const [contextVisible, setContextVisible] = useState(false)

    const { url, label, icon, alt } = props.props

    return (
        <span
            style={{ display: 'inline-block', position: 'relative', zIndex: contextVisible ? 2 : 1 }}
            onMouseOver={() => setContextVisible(true)}
            onMouseLeave={() => setContextVisible(false)}
        >
            <Link className='util-link' href={url} target="_blank">
                <span>
                    <Image
                        src={icon ? icon : '/icons/non-logo.svg'}
                        width={32}
                        height={32}
                        alt={alt.desc}
                    />
                    {label}
                    {<CircleArrowOutUpRight style={{marginLeft: '12px'}}/>}
                </span>
            </Link>

            {contextVisible ? <AltContext desc={alt.desc} tags={alt.tags} /> : null}
        </span>
    )
}

export default LinkComponent