import Link from "next/link";

export default function NotesPage() {
  return (
    <div>
      <div className="flex"></div>
      <h1 className="font-bold">Notes</h1>
      <Link href="/todos/new">Add New Notes</Link>
    </div>
  );
}
