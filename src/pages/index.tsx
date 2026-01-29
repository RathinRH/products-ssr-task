type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: {
    rate: number;
  };
};

type HomeProps = {
  products: Product[];
};

export default function Home({ products }: HomeProps) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products List</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "10px",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "contain",
              }}
            />

            <h3 style={{ fontSize: "14px" }}>{product.title}</h3>
            <p>
              <strong>₹ {product.price}</strong>
            </p>
            <p style={{ fontSize: "12px" }}>
              Rating: {product.rating.rate} ⭐
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products", {
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      console.error("Fetch failed with status:", res.status);
      return {
        props: {
          products: [],
        },
      };
    }

    const products = await res.json();

    return {
      props: {
        products,
      },
    };
  } catch (error) {
    console.error("SSR fetch error:", error);

    return {
      props: {
        products: [],
      },
    };
  }
}

