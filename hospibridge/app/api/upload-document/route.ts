/**
 * Server-side document upload proxy.
 * Receives the file from the browser, uploads it to Firebase Storage
 * using the REST API with the user's Firebase ID token — bypasses CORS entirely
 * since the request originates from the Next.js server, not the browser.
 */
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const userId = formData.get("userId") as string | null;
    const idToken = formData.get("idToken") as string | null;

    if (!file || !userId || !idToken) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File must be under 5MB" }, { status: 400 });
    }

    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
    const safeName = file.name.replace(/[^a-zA-Z0-9._\-() ]/g, "_");
    const objectPath = `documents/${userId}/${Date.now()}_${safeName}`;
    const encodedPath = encodeURIComponent(objectPath);

    const uploadUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o?name=${encodedPath}&uploadType=media`;

    const buffer = await file.arrayBuffer();

    const uploadRes = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${idToken}`,
        "Content-Type": file.type || "application/octet-stream",
        "Content-Length": buffer.byteLength.toString(),
      },
      body: buffer,
    });

    if (!uploadRes.ok) {
      const err = await uploadRes.text();
      console.error("Storage upload failed:", err);
      return NextResponse.json({ error: "Upload failed", detail: err }, { status: 500 });
    }

    const result = await uploadRes.json();

    // Build the download URL
    const downloadUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o/${encodedPath}?alt=media&token=${result.downloadTokens ?? ""}`;

    return NextResponse.json({ url: downloadUrl, fileName: file.name });
  } catch (err) {
    console.error("Upload proxy error:", err);
    return NextResponse.json({ error: "Server error during upload" }, { status: 500 });
  }
}
