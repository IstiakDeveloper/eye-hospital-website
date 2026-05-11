import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type Message = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    message: string;
    created_at: string;
};

export default function AdminContactShow({ message }: { message: Message }) {
    return (
        <div>
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/admin/contact-messages">← Back</Link>
            </Button>
            <h1 className="text-2xl font-bold text-slate-900">Message from {message.name}</h1>
            <Card className="mt-6 border-slate-200">
                <CardContent className="space-y-3 p-6 text-sm">
                    <p>
                        <span className="font-medium">Email:</span> {message.email}
                    </p>
                    {message.phone ? (
                        <p>
                            <span className="font-medium">Phone:</span> {message.phone}
                        </p>
                    ) : null}
                    <p className="font-medium">Message</p>
                    <p className="whitespace-pre-line rounded-lg bg-slate-50 p-4 text-slate-700">{message.message}</p>
                    <Button
                        variant="destructive"
                        onClick={() => {
                            if (confirm('Delete this message?')) {
                                router.delete(`/admin/contact-messages/${message.id}`);
                            }
                        }}
                    >
                        Delete
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
