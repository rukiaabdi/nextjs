type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;

  return (
    <h1>You visited: /{slug?.join("/")}</h1>
  );
}