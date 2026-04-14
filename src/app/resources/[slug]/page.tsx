import { createClient } from '@/lib/supabase';

export default async function ResourcePage({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  
  // Fetch category and its resources
  const { data: category } = await supabase
    .from('categories')
    .select('*, resources(*)')
    .eq('slug', params.slug)
    .single();

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 uppercase">{category.name} Resources</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {category.resources.map((item: any) => (
          <div key={item.id} className="flex items-center p-4 border rounded-lg hover:shadow-lg transition">
            <div className="flex-1">
              <h2 className="font-medium">{item.title}</h2>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
            <a 
              href={item.file_url} 
              target="_blank" 
              className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-md font-semibold"
            >
              Download PDF
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}