// app/order-confirmation/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import QRCode from "qrcode";
import { orders } from "@/lib/woocommerce/orders";
import { Order } from "@/lib/woocommerce/types";

export default function OrderConfirmationPage() {
  const params = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState<string>("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderData = await orders.get(Number(params.id));
        setOrder(orderData);

        // Generate QR code for Golomt payment
        // if (orderData.paymentData?.socialDeeplink) {
        //   const qr = await QRCode.toDataURL(orderData.paymentData.socialDeeplink)
        //   setQrCode(qr)
        // }
      } catch (error) {
        console.error("Failed to fetch order:", error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchOrder();
    }
  }, [params.id]);

  //todo dg:type error uud zasah
  //todo dg:

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">Ачааллаж байна...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-red-600">Захиалга олдсонгүй</p>
        <Link
          href="/products"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          Буцах
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {/* Success Header */}
      <div className="bg-green-50 p-8 rounded-lg mb-8 text-center">
        <div className="text-green-600 text-6xl mb-4">✓</div>
        <h1 className="text-3xl font-bold mb-2">Баярлалаа!</h1>
        <p className="text-gray-600">Таны захиалга амжилттай баталгаажлаа</p>
      </div>

      {/* Order Number */}
      <div className="bg-white p-6 rounded-lg shadow mb-8 text-center">
        <h2 className="text-xl font-semibold mb-2">Захиалгын дугаар</h2>
        <p className="text-3xl font-bold text-blue-600">#{order.id}</p>
        <p className="text-sm text-gray-600 mt-2">
          Төлөв: <span className="font-semibold">{order.status}</span>
        </p>
      </div>

      {/* Payment Instructions - Golomt */}
      {/*
        {order.payment_method === "golomt" && order.paymentData && (
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h2 className="text-xl font-semibold mb-4">Төлбөр төлөх</h2>

            <div className="text-center mb-6">
              {qrCode && (
                <img
                  src={qrCode}
                  alt="Payment QR"
                  className="mx-auto w-64 h-64"
                />
              )}
              <p className="text-sm text-gray-600 mt-2">
                SocialPay апп-аар QR кодыг уншуулна уу
              </p>
            </div>


              href={order.paymentData.socialDeeplink}
              className="block w-full bg-blue-600 text-white text-center py-3 rounded font-semibold hover:bg-blue-700 mb-4"
            >
              SocialPay апп-р төлөх
            </a>

            <div className="bg-gray-50 p-4 rounded text-sm">
              <p className="font-semibold mb-2">Төлбөрийн мэдээлэл:</p>
              <p>
                Дүн: <span className="font-bold">{order.total}₮</span>
              </p>
              <p>Гүйлгээний код: {order.paymentData.transactionId}</p>
            </div>
          </div>
        )}
        */}

      {/* Payment Instructions - BACS */}
      {order.payment_method === "bacs" && (
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Шилжүүлгийн мэдээлэл
          </h2>

          <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-lg space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Банкны нэр</p>
                <p className="font-bold text-lg">Голомт Банк</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Данс эзэмшигч</p>
                <p className="font-bold text-lg">Columbia LLC</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Дансны дугаар</p>
                <p className="font-bold text-lg">1234567890</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">IBAN</p>
                <p className="font-bold text-lg">MN12GOLO1234567890</p>
              </div>
            </div>

            <div className="border-t-2 border-blue-300 pt-4 mt-4">
              <p className="text-sm text-gray-600 mb-2">
                Гүйлгээний утга (заавал бичнэ үү)
              </p>
              <div className="bg-white border-2 border-red-500 p-4 rounded text-center">
                <p className="text-sm text-gray-600 mb-1">Захиалгын дугаар</p>
                <p className="font-mono font-bold text-3xl text-red-600">
                  ORDER-{order.id}
                </p>
              </div>
            </div>

            <div className="border-t-2 border-blue-300 pt-4">
              <p className="text-sm text-gray-600 mb-2">Төлөх дүн</p>
              <p className="font-bold text-3xl text-green-600">
                {order.total}₮
              </p>
            </div>
          </div>

          {/* Warning Box */}
          <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex items-start">
              <span className="text-2xl mr-3">⚠️</span>
              <div>
                <p className="font-bold text-yellow-800 mb-1">Анхааруулга</p>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Гүйлгээний утгад захиалгын дугаараа заавал бичнэ үү</li>
                  <li>• Буруу дугаар бичвэл захиалга баталгаажихгүй</li>
                  <li>• Шилжүүлсний дараа 1-2 хоногийн дотор баталгаажна</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copy Button */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(`ORDER-${order.id}`);
              alert("Захиалгын дугаар хуулагдлаа");
            }}
            className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded font-semibold"
          >
            📋 Захиалгын дугаар хуулах
          </button>

          {/* Instructions */}
          <div className="mt-6 bg-gray-50 p-4 rounded text-sm">
            <p className="font-semibold mb-2">Төлбөр төлөх заавар:</p>
            <ol className="space-y-1 list-decimal list-inside text-gray-700">
              <li>Банкны апп эсвэл интернет банкаар нэвтэрнэ</li>
              <li>Дээрх дансны дугаар руу шилжүүлэг хийнэ</li>
              <li>Гүйлгээний утгад захиалгын дугаараа бичнэ</li>
              <li>Төлбөр баталгаажсны дараа и-мэйл хүлээн авна</li>
            </ol>
          </div>
        </div>
      )}

      {/* Order Items */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Захиалсан бараа</h2>
        <div className="space-y-3">
          {order.line_items?.map((item) => (
            <div key={item.id} className="flex justify-between border-b pb-3">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">
                  Тоо ширхэг: {item.quantity}
                </p>
              </div>
              <p className="font-semibold">{item.total}₮</p>
            </div>
          ))}
          <div className="flex justify-between text-lg font-bold pt-2">
            <span>Нийт дүн:</span>
            <span>{order.total}₮</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center">
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
        >
          Үргэлжлүүлэн худалдаа авах
        </Link>
        <Link
          href="/account/orders"
          className="border border-gray-300 px-6 py-3 rounded hover:bg-gray-50"
        >
          Миний захиалгууд
        </Link>
      </div>
    </div>
  );
}
