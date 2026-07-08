import { formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function StartupCard({ post }: { post: StartupCardType }) {
    const { _createdAt, views, author: { _id: authorId, name }, title, category, _id, image, description } = post;
    return (
        <>
           <li className="startup-card group">
            <div className="flex-between">
                <p className="startup_card_date">
                    {formatDate(post._createdAt)}
                </p>
                <div className="flex gap-1.5">
                    <EyeIcon className="size-5" />
                    <span className="startup_card_views">{post.views}</span>
                </div>
            </div>

            <div className="flex-between mt-5 gap-5">
                <div className="flex-1">
                    <Link href={`/user/${authorId}`}>
                        <h3 className="text-16-medium line-clamp-1">{name}</h3>
                    </Link>
                    <Link href={`/startup/${_id}`}>
                        <h3 className="text-26-semibold line-clamp-1">{title}</h3>
                    </Link>
                   
                </div>

                <Link href={`/user/${authorId}`}>
                    <Image src="https://placehold.co/48x48" alt="placeholder" className="rounded-full" width={48} height={48} />
                </Link>
            </div>

            <Link href={`/startup/${_id}`}>
            <p className="startup-card_desc">
                {description}
            </p>

            <img src={image} alt="placeholder" className="startup-card_img" />
            </Link>

            <div className="flex-between gap-3 mt-5">
                <Link href={`/query=${category}.lowercase()}`}>
                <p className="text-16-medium">{category}</p>
                </Link>
                <button className="startup-card_btn" aschild="true">
                    <Link href={`/startup/${_id}`}>
                    Details
                    </Link>
                </button>
            </div>
            
           </li>
        </>
    );
}