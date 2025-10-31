import { ShareIcon } from "../icons/shareIcon";

type CardProps = {
  title: string;
  link: string;
  type: "twitter" | "youtube";
};

export function Card({ title, link, type }: CardProps) {
  return (
    <div className="bg-white p-8 rounded-md border-gray-200 max-w-72 border min-w-72 min-h-48 ">
      <div className="flex justify-between">
        <div className="flex items-center text-md">
         
          <div className="text-gray-500 pr-2">
            <ShareIcon />
          </div>
          
          <div className="text-gray-500">{title}</div>
        </div>

        <div className="flex items-center">
          <div className="pr-2">
            <a href={link} target="_blank" rel="noopener noreferrer">
              <ShareIcon />
            </a>
          </div>
          <div className="pr-2">
            <ShareIcon />
          </div>
        </div>
      </div>

      <div className="pt-4 ">
        {type === "youtube" && (
          <iframe
            className="w-full aspect-video rounded-md"
            src={link.replace("watch?v=", "embed/")}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        )}

        {type === "twitter" && (
          <blockquote className="twitter-tweet">
            <a href={link.replace("x.com","twitter.com")}></a>
          </blockquote>
        )}
      </div>
    </div>
  );
}
