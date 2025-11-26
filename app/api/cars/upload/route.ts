import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";

const s3 = new S3Client({ region: process.env.AWS_REGION });

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const webpBuffer = await sharp(buffer).webp({ quality: 80 }).toBuffer();

        const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME!;
        const AWS_S3_FOLDER =
            process.env.NODE_ENV === "production"
                ? process.env.AWS_S3_FOLDER_PROD!
                : process.env.AWS_S3_FOLDER_DEV!;
        const objectName = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;

        const params = {
            Bucket: S3_BUCKET_NAME,
            Key: `${AWS_S3_FOLDER}/${objectName}`,
            Body: webpBuffer,
            ContentType: "image/webp",
            ACL: "private",
            ServerSideEncryption: "AES256",
        };

        await s3.send(new PutObjectCommand(params));

        const url = `https://${S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${AWS_S3_FOLDER}/${objectName}`;

        return NextResponse.json({ success: true, url, name: objectName });
    } catch (err) {
        console.error("Upload failed:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const { objectName } = await req.json();

        const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME!;
        const AWS_S3_FOLDER =
            process.env.NODE_ENV === "production"
                ? process.env.AWS_S3_FOLDER_PROD!
                : process.env.AWS_S3_FOLDER_DEV!;

        const params = {
            Bucket: S3_BUCKET_NAME,
            Key: `${AWS_S3_FOLDER}/${objectName}`,
        };

        await s3.send(new DeleteObjectCommand(params));

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Delete failed:", err);
        return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}