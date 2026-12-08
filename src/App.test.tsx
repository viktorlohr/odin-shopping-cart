import { createMemoryRouter, RouterProvider } from "react-router";
import type { ShopItem } from "./types";
import { routes } from "./routes";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const products: ShopItem[] = [
  {
    id: 1,
    title: "Foo",
    description: "desc foo",
    price: 42,
    category: "Foocat",
    image: "https://placehold.co/600x400",
  },
  {
    id: 2,
    title: "Bar",
    description: "desc bar",
    price: 12.3,
    category: "barcat",
    image: "https://placehold.co/400",
  },
];

function renderApp(path = "/") {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

beforeEach(() => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(JSON.stringify(products)),
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("The App", () => {
  it("lets a user go to the shop, add an item, see it in the cart, and remove it", async () => {
    const user = userEvent.setup();

    renderApp();
    expect(screen.getByRole("heading", { name: "Home" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Shop" }));
    expect(await screen.findByText("Foo")).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: /add/i })[0]);

    const cartLink = () => screen.getByRole("link", { name: /cart/i });
    expect(cartLink()).toHaveTextContent("1");

    await user.click(cartLink());
    expect(screen.getByRole("heading", { name: "Cart" })).toBeInTheDocument();

    expect(await screen.findByText(/foo/i)).toBeInTheDocument();

    await user.click(await screen.findByText(/remove/i));

    expect(screen.queryByText(/foo/i)).not.toBeInTheDocument();
  });
});
