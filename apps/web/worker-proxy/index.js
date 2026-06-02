export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.hostname = "another-life-4r0.pages.dev";
    return fetch(new Request(url, request));
  }
};
