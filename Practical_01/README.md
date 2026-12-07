# Experiment 1

Aim: Explain Client–Server Architecture and observe HTTP Requests and Responses using Browser Developer Tools.

Client–Server Architecture
In the client–server model, the client (a web browser) sends a request to a server over the internet using the HTTP/HTTPS protocol. The server processes the request and sends back a response containing the requested resource (HTML, CSS, JavaScript, images, JSON, etc.). The browser then renders the response for the user.
Flow: User enters URL → DNS lookup → TCP connection → HTTP request → Server processes → HTTP response → Browser renders page.
Sample HTTP Request
GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html
Connection: keep-alive

Sample HTTP Response
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 1256
Server: Apache

<!DOCTYPE html>
<html> ... </html>

Steps to observe requests using Browser Developer Tools
1. Open Google Chrome and visit any website (for example, https://www.example.com).
2. Press F12 (or Ctrl + Shift + I) to open Developer Tools and select the Network tab.
3. Reload the page (F5). All requests made by the page are listed with their Name, Status, Type, Size and Time.
4. Click on any request to view the Headers tab (request method, URL, status code, request headers and response headers).
5. Open the Preview / Response tab to view the data returned by the server.
6. Use the Timing tab to see the time taken by each phase of the request.
Common HTTP status codes
200 OK – request successful; 301 – moved permanently; 304 – not modified (cached); 404 – not found; 500 – internal server error.
