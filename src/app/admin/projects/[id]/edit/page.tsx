import { getProject } from "@/actions/projects";
import { EditProjectForm } from "@/components/admin/edit-project-form";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const { success, data } = await getProject(id);

    if (!success || !data) {
        notFound();
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Edit Project</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Edit Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <EditProjectForm project={data} />
                </CardContent>
            </Card>
        </div>
    );
}
