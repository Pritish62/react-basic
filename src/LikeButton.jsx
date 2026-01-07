import { useState } from "react"

export default function LikeButton() {
    const [isLike, setIsLike] = useState(false);

    const like = () => {
        setIsLike(!isLike);
    }
    return (
        <div>
            <p onClick={like}>{
                !isLike ? (<i class="fa-regular fa-heart"></i>) : (<i class="fa-solid fa-heart"></i>)}

            </p>
        </div>
    )
}