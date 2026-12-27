import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Student Portal</h1>

      <Link href="/register">
        Register Student
      </Link>
    </div>
  );
}