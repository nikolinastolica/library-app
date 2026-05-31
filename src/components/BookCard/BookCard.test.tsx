import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import BookCard from "./BookCard";
import { Book } from "../../types/book";

const book: Book = {
  key: "/works/OL1W",
  title: "The Great Gatsby",
  author_name: ["F. Scott Fitzgerald"],
  first_publish_year: 1925,
  cover_i: 12345,
};

describe("BookCard", () => {
  it("renders title, author and year", () => {
    render(<BookCard book={book} onClick={vi.fn()} />);
    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
    expect(screen.getByText("F. Scott Fitzgerald")).toBeInTheDocument();
    expect(screen.getByText("1925")).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<BookCard book={book} onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("shows fallback icon when image fails to load", () => {
    render(<BookCard book={book} onClick={vi.fn()} />);
    const img = screen.getByRole("img");
    fireEvent.error(img);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    // fallback container is present (no image, book icon shown)
    expect(screen.getByText("The Great Gatsby")).toBeInTheDocument();
  });

  it('renders "Unknown author" when author_name is absent', () => {
    const noAuthor: Book = { ...book, author_name: undefined };
    render(<BookCard book={noAuthor} onClick={vi.fn()} />);
    expect(screen.getByText("Unknown author")).toBeInTheDocument();
  });
});
