import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { renderRichText } from "./richText";

afterEach(cleanup);

describe("renderRichText", () => {
  it("shows user HTML as text instead of elements", () => {
    const text = '<img src="x" onerror="alert(1)">';
    const { container } = render(<p>{renderRichText(text)}</p>);
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toBe(text);
  });

  it("makes text between paired markers bold", () => {
    const { container } = render(<p>{renderRichText("a **b** c")}</p>);
    expect(container.querySelector("strong")?.textContent).toBe("b");
  });

  it("converts a newline into a line break", () => {
    const { container } = render(<p>{renderRichText("first\nsecond")}</p>);
    expect(container.querySelectorAll("br")).toHaveLength(1);
    expect(container.textContent).toBe("firstsecond");
  });

  it("leaves plain text unchanged", () => {
    const text = "A description without formatting.";
    const { container } = render(<p>{renderRichText(text)}</p>);
    expect(container.textContent).toBe(text);
    expect(container.querySelector("strong")).toBeNull();
  });

  it("keeps unmatched bold markers literal", () => {
    const text = "a **b";
    const { container } = render(<p>{renderRichText(text)}</p>);
    expect(container.textContent).toBe(text);
    expect(container.querySelector("strong")).toBeNull();
  });
});
