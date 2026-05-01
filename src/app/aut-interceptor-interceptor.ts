import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';

@Injectable()
export class autInterceptorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const btoken = localStorage.getItem('jwtToken');
    console.log("AuthInterceptor: Retrieved token from localStorage:", btoken);
    if (btoken) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${btoken}` }
      });
      return next.handle(req);
    }
    return next.handle(req);
  }
}
