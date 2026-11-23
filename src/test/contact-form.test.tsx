import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Contact from "@/pages/Contact";

const renderForm = (path = "/contact") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Contact />
    </MemoryRouter>,
  );

const fill = () => {
  fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Sipho Dlamini" } });
  fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "sipho@example.co.za" } });
  fireEvent.change(screen.getByLabelText(/what can we help with/i), { target: { value: "gym-management" } });
  fireEvent.change(screen.getByLabelText(/^message/i), { target: { value: "Please show me the gym system." } });
};

let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(Date, "now").mockReturnValue(1_000_000);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Contact form", () => {
  it("shows validation errors and does not submit invalid data", async () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/^name/i)).toHaveAttribute("aria-invalid", "true");
  });

  it("shows success only after the API confirms delivery", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ name: "Sipho Dlamini", topic: "gym-management", website: "" });
  });

  it("shows an error with direct contact details when delivery fails", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: false, error: "not_configured" }), { status: 503 }));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/temporarily unavailable/i);
    expect(screen.queryByText(/your message has been sent/i)).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("info@nextgenintelligence.co.za");
  });

  it("handles network failures", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't reach our server/i);
  });

  it("pre-selects the topic from the URL", () => {
    renderForm("/contact?topic=proplyst");
    expect(screen.getByLabelText(/what can we help with/i)).toHaveValue("proplyst");
  });

  it("disables the button while sending", async () => {
    let resolve!: (r: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole("button", { name: /sending/i })).toBeDisabled());
    resolve(new Response(JSON.stringify({ ok: true })));
    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
  });
});
