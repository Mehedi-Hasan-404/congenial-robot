
"use client";

import { useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { PDFDocument, degrees } from "pdf-lib";
import {
  ArrowDownToLine, ArrowRight, Check, ChevronDown, FileImage, FileText, Github,
  Image as ImageIcon, Menu, Moon, Search, ShieldCheck, Sparkles, Sun, Type,
  X, Zap, Calculator, QrCode, Code2, FilePlus2, Copy, RotateCw, Link2
} from "lucide-react";

type Tool = {
  id: string;
  name: string;
  desc: string;
  category: string;
  icon: any;
  tags: string[];
};

const tools: Tool[] = [
  { id: "qr", name: "QR Code Generator", desc: "Create a downloadable QR code from any text or link.", category: "Popular", icon: QrCode, tags: ["qr", "barcode", "link"] },
  { id: "compress", name: "Image Compressor", desc: "Reduce image file size in your browser.", category: "Image", icon: ImageIcon, tags: ["image", "jpg", "jpeg", "png", "webp", "compress"] },
  { id: "resize", name: "Image Resizer", desc: "Resize an image to custom dimensions.", category: "Image", icon: FileImage, tags: ["image", "resize", "photo"] },
  { id: "word", name: "Word Counter", desc: "Count words, characters, sentences and reading time.", category: "Text", icon: Type, tags: ["text", "words", "character"] },
  { id: "case", name: "Text Case Converter", desc: "Convert text to upper, lower, title or sentence case.", category: "Text", icon: Type, tags: ["text", "uppercase", "lowercase"] },
  { id: "json", name: "JSON Formatter", desc: "Format and validate JSON data.", category: "Developer", icon: Code2, tags: ["json", "developer", "format"] },
  { id: "base64", name: "Base64 Encoder / Decoder", desc: "Encode text to Base64 or decode it back.", category: "Developer", icon: Code2, tags: ["base64", "encode", "decode"] },
  { id: "url", name: "URL Encoder / Decoder", desc: "Safely encode or decode URL text.", category: "Developer", icon: Link2, tags: ["url", "encode", "decode"] },
  { id: "calc", name: "Percentage Calculator", desc: "Calculate percentages and percentage changes.", category: "Calculator", icon: Calculator, tags: ["math", "percentage", "calculator"] },
  { id: "pdfmerge", name: "PDF Merger", desc: "Combine multiple PDF files into one PDF.", category: "PDF", icon: FilePlus2, tags: ["pdf", "merge", "combine"] },
  { id: "pdfrotate", name: "PDF Rotator", desc: "Rotate all pages in a PDF and download it.", category: "PDF", icon: RotateCw, tags: ["pdf", "rotate", "pages"] }
];

const categories = ["All Tools", "Popular", "Image", "PDF", "Text", "Developer", "Calculator"];

export default function Home() {
  const [active, setActive] = useState("All Tools");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(
    () => tools.filter(t =>
      (active === "All Tools" || t.category === active) &&
      (t.name + " " + t.desc + " " + t.tags.join(" ")).toLowerCase().includes(query.toLowerCase())
    ),
    [active, query]
  );

  const tool = tools.find(t => t.id === selected);

  const choose = (id: string) => {
    setSelected(id);
    setMobileOpen(false);
  };

  return (
    <main className={dark ? "site dark" : "site light"}>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brandMark">a.</span>
          <span>allu<span className="brandAccent">tools</span></span>
        </a>

        <nav className={mobileOpen ? "nav open" : "nav"}>
          <a href="#tools" onClick={() => setMobileOpen(false)}>Explore tools</a>
          <a href="#why" onClick={() => setMobileOpen(false)}>Why AlluTools</a>
          <a href="#faq" onClick={() => setMobileOpen(false)}>FAQ</a>
        </nav>

        <div className="headerActions">
          <button className="iconBtn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a className="githubBtn" href="https://github.com" target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub
          </a>

          <button className="iconBtn mobileMenu" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="heroGlow" />

        <div className="heroContent">
          <div className="eyebrow">
            <span className="pulse" /> YOUR EVERYDAY DIGITAL TOOLBOX
          </div>

          <h1>Small tasks.<br /><span>Big time saved.</span></h1>

          <p className="heroText">
            A growing collection of free, fast and simple tools to make your digital life easier.
            No complicated setup. Just get things done.
          </p>

          <div className="heroSearch">
            <Search size={20} />
            <input
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Search 11+ free tools..."
            />
            <kbd>⌘ K</kbd>
          </div>

          <div className="heroMeta">
            <span><ShieldCheck size={15} /> Private in-browser processing for supported tools</span>
            <span><Zap size={15} /> Free to use</span>
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <div className="orbit orbit1" />
          <div className="orbit orbit2" />

          <div className="visualCard mainVisual">
            <div className="visualTop"><span /><span /><span /></div>
            <div className="visualQr">
              <div className="qrPattern">
                <i /><i /><i /><i /><i /><i /><i /><i /><i />
              </div>
            </div>
            <div className="visualLine long" />
            <div className="visualLine" />
          </div>

          <div className="floatIcon floatA"><QrCode size={25} /></div>
          <div className="floatIcon floatB"><ImageIcon size={24} /></div>
          <div className="floatIcon floatC"><FileText size={23} /></div>

          <div className="visualLabel">TOOLS THAT JUST WORK <Sparkles size={13} /></div>
        </div>
      </section>

      <section className="trustStrip">
        <div><strong>11+</strong><span>Useful tools</span></div>
        <div><strong>100%</strong><span>Free to start</span></div>
        <div><strong>0</strong><span>Account required</span></div>
        <div><strong>Private</strong><span>Browser-based tools</span></div>
      </section>

      <section className="toolsSection" id="tools">
        <div className="sectionHead">
          <div>
            <div className="eyebrow">THE TOOLBOX</div>
            <h2>Find your <span>tool.</span></h2>
            <p>Everything you need, without the extra steps.</p>
          </div>
          <div className="toolCount">{filtered.length} TOOLS AVAILABLE</div>
        </div>

        <div className="categoryBar">
          {categories.map(c => (
            <button
              key={c}
              className={active === c ? "category active" : "category"}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="toolGrid">
          {filtered.map(t => (
            <button className="toolCard" key={t.id} onClick={() => choose(t.id)}>
              <div className="toolIcon"><t.icon size={21} /></div>
              <div className="toolCardText">
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
              <span className="cardArrow"><ArrowRight size={17} /></span>
              <span className="toolTag">{t.category}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty">No tools found. Try a different search.</div>
        )}
      </section>

      <section className="whySection" id="why">
        <div className="whyIntro">
          <div className="eyebrow">WHY ALLUTOOLS</div>
          <h2>Less friction.<br /><span>More doing.</span></h2>
          <p>
            Useful utilities should be easy to find and simple to use.
            That is the whole idea behind AlluTools.
          </p>
        </div>

        <div className="featureList">
          <div className="feature">
            <div className="featureIcon"><Zap /></div>
            <div>
              <h3>Fast by design</h3>
              <p>Lightweight tools with straightforward interfaces. No unnecessary steps.</p>
            </div>
          </div>

          <div className="feature">
            <div className="featureIcon"><ShieldCheck /></div>
            <div>
              <h3>Privacy-minded</h3>
              <p>Supported tools process files locally in your browser. Your files are not uploaded by this starter.</p>
            </div>
          </div>

          <div className="feature">
            <div className="featureIcon"><Sparkles /></div>
            <div>
              <h3>Simple for everyone</h3>
              <p>Clear controls and useful results on desktop, tablet and mobile.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faqSection" id="faq">
        <div className="eyebrow">GOOD TO KNOW</div>
        <h2>Frequently asked <span>questions.</span></h2>

        <div className="faqGrid">
          <details>
            <summary>Are the tools free? <ChevronDown /></summary>
            <p>Yes. All tools included in this starter are free to use.</p>
          </details>

          <details>
            <summary>Do I need an account? <ChevronDown /></summary>
            <p>No account or sign-up is required.</p>
          </details>

          <details>
            <summary>Are my files uploaded? <ChevronDown /></summary>
            <p>Image tools and PDF tools in this starter run in your browser. Files are processed on your device.</p>
          </details>

          <details>
            <summary>Can I use this on mobile? <ChevronDown /></summary>
            <p>Yes. The interface is responsive and designed to work on phones and larger screens.</p>
          </details>
        </div>
      </section>

      <footer>
        <a className="brand" href="#">
          <span className="brandMark">a.</span>
          <span>allu<span className="brandAccent">tools</span></span>
        </a>
        <p>Useful tools. No fuss. © {new Date().getFullYear()} AlluTools.</p>
        <a href="mailto:hello@allutools.com">Contact</a>
      </footer>

      {tool && <ToolModal tool={tool} onClose={() => setSelected(null)} />}
    </main>
  );
}

function ToolModal({ tool, onClose }: { tool: Tool; onClose: () => void }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);

  const [quality, setQuality] = useState(0.75);
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("600");

  const [number, setNumber] = useState("250");
  const [percent, setPercent] = useState("15");

  const [mode, setMode] = useState("encode");
  const [resultUrl, setResultUrl] = useState("");

  const fileRef = useRef<HTMLInputElement>(null);
  const file2Ref = useRef<HTMLInputElement>(null);

  const notify = (s: string) => {
    setMessage(s);
    setTimeout(() => setMessage(""), 3500);
  };

  const download = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const run = async () => {
    setBusy(true);
    setOutput("");
    setMessage("");

    try {
      if (tool.id === "qr") {
        const url = await QRCode.toDataURL(
          input.trim() || "https://allutools.com",
          {
            width: 640,
            margin: 2,
            color: { dark: "#14251e", light: "#ffffff" }
          }
        );

        setResultUrl(url);
        setOutput(url);
        notify("QR code generated.");
      }

      else if (tool.id === "word") {
        const words = input.trim() ? input.trim().split(/\s+/).length : 0;
        const chars = input.length;
        const sentences = input.trim() ? input.split(/[.!?]+/).filter(Boolean).length : 0;

        setOutput(
          `Words: ${words}\nCharacters: ${chars}\nCharacters (no spaces): ${input.replace(/\s/g, "").length}\nSentences: ${sentences}\nReading time: ${Math.max(1, Math.ceil(words / 200))} min`
        );
      }

      else if (tool.id === "case") {
        const v =
          mode === "upper" ? input.toUpperCase() :
          mode === "lower" ? input.toLowerCase() :
          mode === "title" ? input.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) :
          input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();

        setOutput(v);
      }

      else if (tool.id === "json") {
        setOutput(JSON.stringify(JSON.parse(input), null, 2));
        notify("Valid JSON.");
      }

      else if (tool.id === "base64") {
        setOutput(
          mode === "encode"
            ? btoa(unescape(encodeURIComponent(input)))
            : decodeURIComponent(escape(atob(input.trim())))
        );
      }

      else if (tool.id === "url") {
        setOutput(
          mode === "encode"
            ? encodeURIComponent(input)
            : decodeURIComponent(input)
        );
      }

      else if (tool.id === "calc") {
        const n = Number(number);
        const p = Number(percent);

        if (!Number.isFinite(n) || !Number.isFinite(p)) {
          throw new Error("Enter valid numbers.");
        }

        setOutput(
          `${p}% of ${n} = ${(n * p / 100).toLocaleString()}\n${n} increased by ${p}% = ${(n * (1 + p / 100)).toLocaleString()}\n${n} decreased by ${p}% = ${(n * (1 - p / 100)).toLocaleString()}`
        );
      }

      else if (tool.id === "compress" || tool.id === "resize") {
        if (!file) throw new Error("Choose an image first.");

        const img = new Image();
        const src = URL.createObjectURL(file);

        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("Could not read image."));
          img.src = src;
        });

        const w = tool.id === "resize"
          ? Math.max(1, Number(width) || img.width)
          : img.width;

        const h = tool.id === "resize"
          ? Math.max(1, Number(height) || img.height)
          : Math.round(img.height * (w / img.width));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas is not supported.");

        ctx.drawImage(img, 0, 0, w, h);

        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            b => b ? resolve(b) : reject(new Error("Image export failed.")),
            "image/jpeg",
            quality
          );
        });

        URL.revokeObjectURL(src);

        download(
          blob,
          tool.id === "resize"
            ? "allutools-resized.jpg"
            : "allutools-compressed.jpg"
        );

        setOutput(
          `Original size: ${(file.size / 1024).toFixed(1)} KB\nNew size: ${(blob.size / 1024).toFixed(1)} KB\nDimensions: ${w} × ${h}`
        );

        notify("Image ready to download.");
      }

      else if (tool.id === "pdfmerge") {
        if (!file || !file2) {
          throw new Error("Choose two PDF files.");
        }

        const merged = await PDFDocument.create();

        for (const f of [file, file2]) {
          const pdf = await PDFDocument.load(await f.arrayBuffer());
          const pages = await merged.copyPages(pdf, pdf.getPageIndices());
          pages.forEach(p => merged.addPage(p));
        }

        const bytes = await merged.save();

        const blob = new Blob(
          [new Uint8Array(bytes).buffer],
          { type: "application/pdf" }
        );

        download(blob, "allutools-merged.pdf");

        setOutput("Your PDFs have been merged and downloaded.");
        notify("PDF merged.");
      }

      else if (tool.id === "pdfrotate") {
        if (!file) {
          throw new Error("Choose a PDF first.");
        }

        const pdf = await PDFDocument.load(await file.arrayBuffer());

        pdf.getPages().forEach(p =>
          p.setRotation(degrees((p.getRotation().angle + 90) % 360))
        );

        const bytes = await pdf.save();

        const blob = new Blob(
          [new Uint8Array(bytes).buffer],
          { type: "application/pdf" }
        );

        download(blob, "allutools-rotated.pdf");

        setOutput(`Rotated ${pdf.getPageCount()} page(s) clockwise and downloaded.`);
        notify("PDF rotated.");
      }
    }

    catch (e) {
      notify(e instanceof Error ? e.message : "Something went wrong.");
    }

    finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      notify("Copied to clipboard.");
    } catch {
      notify("Clipboard access unavailable.");
    }
  };

  const isImage = tool.id === "compress" || tool.id === "resize";
  const isPdf = tool.id === "pdfmerge" || tool.id === "pdfrotate";

  return (
    <div
      className="modalBackdrop"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="toolModal" role="dialog" aria-modal="true" aria-label={tool.name}>
        <div className="modalHead">
          <div>
            <div className="eyebrow">ALLUTOOLS WORKSPACE</div>
            <h2>{tool.name}</h2>
            <p>{tool.desc}</p>
          </div>

          <button className="iconBtn" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>

        <div className="modalBody">
          {tool.id === "qr" && (
            <>
              <label>Text or URL</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="https://example.com"
                rows={3}
              />
            </>
          )}

          {tool.id === "word" && (
            <>
              <label>Your text</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Paste or type your text here..."
                rows={7}
              />
            </>
          )}

          {tool.id === "case" && (
            <>
              <label>Your text</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type something..."
                rows={5}
              />

              <label>Conversion</label>
              <select value={mode} onChange={e => setMode(e.target.value)}>
                <option value="upper">UPPERCASE</option>
                <option value="lower">lowercase</option>
                <option value="title">Title Case</option>
                <option value="sentence">Sentence case</option>
              </select>
            </>
          )}

          {["json", "base64", "url"].includes(tool.id) && (
            <>
              <label>Input</label>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Paste your text here..."
                rows={6}
              />

              {tool.id !== "json" && (
                <>
                  <label>Action</label>
                  <select value={mode} onChange={e => setMode(e.target.value)}>
                    <option value="encode">Encode</option>
                    <option value="decode">Decode</option>
                  </select>
                </>
              )}
            </>
          )}

          {tool.id === "calc" && (
            <div className="twoInputs">
              <div>
                <label>Number</label>
                <input
                  value={number}
                  onChange={e => setNumber(e.target.value)}
                  inputMode="decimal"
                />
              </div>

              <div>
                <label>Percentage (%)</label>
                <input
                  value={percent}
                  onChange={e => setPercent(e.target.value)}
                  inputMode="decimal"
                />
              </div>
            </div>
          )}

          {isImage && (
            <>
              <label>Choose an image</label>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={e => setFile(e.target.files?.[0] || null)}
              />

              {file && (
                <p className="fileInfo">
                  {file.name} · {(file.size / 1024).toFixed(1)} KB
                </p>
              )}

              {tool.id === "resize" && (
                <div className="twoInputs">
                  <div>
                    <label>Width (px)</label>
                    <input value={width} onChange={e => setWidth(e.target.value)} />
                  </div>

                  <div>
                    <label>Height (px)</label>
                    <input value={height} onChange={e => setHeight(e.target.value)} />
                  </div>
                </div>
              )}

              <label>JPEG quality: {Math.round(quality * 100)}%</label>
              <input
                type="range"
                min="0.2"
                max="1"
                step="0.05"
                value={quality}
                onChange={e => setQuality(Number(e.target.value))}
              />

              <p className="hint">
                Exports as JPEG. Transparent areas may appear with a white background.
              </p>
            </>
          )}

          {isPdf && (
            <>
              <label>{tool.id === "pdfmerge" ? "First PDF" : "PDF file"}</label>

              <input
                ref={fileRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={e => setFile(e.target.files?.[0] || null)}
              />

              {file && <p className="fileInfo">{file.name}</p>}

              {tool.id === "pdfmerge" && (
                <>
                  <label>Second PDF</label>
                  <input
                    ref={file2Ref}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={e => setFile2(e.target.files?.[0] || null)}
                  />

                  {file2 && <p className="fileInfo">{file2.name}</p>}
                </>
              )}
            </>
          )}

          <button className="runBtn" onClick={run} disabled={busy}>
            {busy
              ? "Working..."
              : tool.id === "qr"
                ? "Generate QR code"
                : isImage
                  ? "Process image"
                  : isPdf
                    ? "Process PDF"
                    : "Convert"
            }
            <ArrowRight size={17} />
          </button>

          {message && (
            <div className="notice">
              <Check size={16} />{message}
            </div>
          )}

          {output && (
            <div className="outputBox">
              <div className="outputHead">
                <strong>Result</strong>
                <button className="copyBtn" onClick={copy}>
                  <Copy size={14} /> Copy
                </button>
              </div>

              {tool.id === "qr" && resultUrl ? (
                <img className="qrResult" src={resultUrl} alt="Generated QR code" />
              ) : (
                <pre>{output}</pre>
              )}

              {tool.id === "qr" && resultUrl && (
                <a className="downloadBtn" href={resultUrl} download="allutools-qr.png">
                  <ArrowDownToLine size={16} /> Download QR PNG
                </a>
              )}
            </div>
          )}
        </div>

        <div className="modalFoot">
          <ShieldCheck size={15} /> Processing happens in your browser for these tools.
        </div>
      </section>
    </div>
  );
}
