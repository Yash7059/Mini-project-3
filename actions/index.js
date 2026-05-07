"use server"

import dbConnect from "@/lib/db"
import Contact from "@/models/Contact"
import { revalidatePath, revalidateTag } from "next/cache"
import { unstable_cache } from "next/cache"

export async function createContact(formData) {
    try {
        await dbConnect()
        const name = formData.get("name")
        const email = formData.get("email")
        const subject = formData.get("subject")
        const message = formData.get("message")

        if (!name || !email || !subject || !message) {
            return {
                success: false,
                error: "All Filed are requied"
            }
        }

        const contact = await Contact.create({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
        })

        return {
            success: true,
            message: "Message sent successfully",
            contactId: contact._id.toString()
        }
    } catch (error) {
        console.log("Error Creating contact: ", error)
        return {
            success: false,
            error: "somthing went wrong. please try again"
        }
    }
}

export async function getContacs() {
    try {
    await dbConnect();
    const contacts = await Contact.find({}).sort({ createdAt: -1 }).lean();

    return contacts.map((contact) => ({
      ...contact,
      _id: contact._id.toString(),
      createdAt: contact.createdAt,
      updatedAt: contact.updatedAt,
    }));
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return [];
  }
}

export async function updateContact(contactId, status) {
  try {
    console.log(status);
    await dbConnect();
    await Contact.findByIdAndUpdate(contactId, { status });

      revalidateTag("contact-stats")
  
    return { success: true };
  } catch (error) {
    console.error("Error updating contact status:", error);
    return { success: false, error: "Failed to update status" };
  }
}

export async function getContactStats() {
    const getCachedStats = unstable_cache(
        async()=>{
            await dbConnect()
            const total = await Contact.countDocuments()
            const newCount = await Contact.countDocuments({status: "new"})
            const readCount = await Contact.countDocuments({status: "read"})
            const repliedCount = await Contact.countDocuments({status: "replied"})

            return {total, newCount, readCount, repliedCount}
        },
        ["constact-stats"],
        {tags:["constact-stats"]}
    )
    return  getCachedStats()
}