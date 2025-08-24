import Button from "../ui/button.js";
import {HomeIcon} from '@primer/octicons-react'
import {PeopleIcon} from '@primer/octicons-react'
import {BookIcon} from '@primer/octicons-react'
import {TrophyIcon} from '@primer/octicons-react'
import {GiftIcon} from '@primer/octicons-react'
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="">
      <Button variant="link">
        <Link className="flex flex-row items-center gap-2" href="/">
            <HomeIcon size={16} />
            Dashboard
        </Link>
      </Button>
      <Button variant="link">
        <Link className="flex flex-row items-center gap-2" href="/studygroups">
            <PeopleIcon size={16} />
            Study Groups
        </Link>
      </Button>
      <Button variant="link">
        <Link className="flex flex-row items-center gap-2" href="/notes">
            <BookIcon size={16} />
            Notes...
        </Link>
      </Button>
      <Button variant="link">
        <Link className="flex flex-row items-center gap-2" href="/leaderboard">
            <TrophyIcon size={16} />
            Leaderboard
        </Link>
      </Button>
       <Button variant="link">
        <Link className="flex flex-row items-center gap-2" href="/rewards">
            <GiftIcon size={16} />
            Rewards
        </Link>
      </Button>
    </nav>
  );
}