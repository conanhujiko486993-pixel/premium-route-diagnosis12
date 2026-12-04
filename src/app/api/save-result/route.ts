export async function POST(
  request: Request
) {

  const body =
    await request.json();

  console.log(body);

  const response =
    await fetch(
      process.env
        .NEXT_PUBLIC_GAS_URL!,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body:
          JSON.stringify(body),
      }
    );

  const text =
    await response.text();

    console.log(
  "GAS URL",
  process.env
    .NEXT_PUBLIC_GAS_URL
);

  console.log(text);

  return Response.json({
    success:
      response.ok,
  });
}
