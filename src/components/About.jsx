"use client";

   
                                            
  
                                
                                                    
                                     
                                                             
      
  
                         
                                                                                                              
                                                                                        
                                                               
                                                    
                                                                                               
                                                  
  
                                                                                              
                                                                        
  
                                                                                          
   

import Image from "next/image";
import Link from "next/link";
import { isValidElement, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LogoLoop from "./LogoLoop";
import Contact from "./banner";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

                                                             
const BRAND = {
  react: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
  next: "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z",
  js: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
  ts: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z",
  tailwind: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z",
  gsap: "M9.83,7.59C10.647,7.595 11.267,7.828 11.672,8.282C12.055,8.713 12.239,9.336 12.219,10.132L12.205,10.193C12.197,10.211 12.185,10.229 12.17,10.243C12.14,10.272 12.099,10.288 12.057,10.288L10.398,10.288C10.29,10.288 10.199,10.2 10.199,10.093C10.199,9.669 10.071,9.435 9.809,9.383L9.689,9.372C9.347,9.372 9.125,9.583 9.119,9.951C9.112,10.361 9.344,10.734 10.004,11.374C10.872,12.19 11.221,12.913 11.204,13.867C11.177,15.411 10.127,16.41 8.531,16.41C7.716,16.41 7.093,16.191 6.678,15.761C6.258,15.324 6.066,14.683 6.106,13.855C6.108,13.813 6.125,13.772 6.155,13.743C6.185,13.714 6.226,13.698 6.267,13.698L7.983,13.698C8.007,13.699 8.03,13.705 8.052,13.715C8.073,13.726 8.092,13.741 8.107,13.76C8.12,13.775 8.129,13.793 8.135,13.813C8.14,13.832 8.141,13.853 8.137,13.873C8.118,14.171 8.171,14.394 8.288,14.518C8.363,14.598 8.469,14.639 8.599,14.639C8.916,14.639 9.102,14.414 9.109,14.024C9.115,13.687 9.007,13.39 8.427,12.792C7.676,12.058 7.003,11.3 7.024,10.108C7.037,9.416 7.311,8.784 7.798,8.327C8.312,7.845 9.014,7.59 9.83,7.59ZM4.047,7.618C4.794,7.612 5.381,7.842 5.789,8.303C6.221,8.79 6.44,9.524 6.441,10.485C6.44,10.527 6.422,10.567 6.392,10.597C6.362,10.626 6.322,10.643 6.28,10.643L4.479,10.643C4.448,10.642 4.417,10.629 4.395,10.607C4.373,10.584 4.361,10.553 4.36,10.522C4.346,9.899 4.172,9.576 3.828,9.538L3.757,9.534C3.067,9.535 2.66,10.472 2.444,10.992C2.142,11.719 1.988,12.507 2.018,13.293C2.033,13.659 2.092,14.173 2.438,14.386C2.746,14.575 3.185,14.45 3.451,14.24C3.716,14.031 3.93,13.669 4.02,13.339C4.033,13.293 4.033,13.258 4.021,13.241C4.015,13.233 4.003,13.229 3.989,13.226L3.485,13.222C3.461,13.222 3.436,13.216 3.414,13.206C3.392,13.196 3.372,13.181 3.356,13.162C3.344,13.148 3.335,13.13 3.331,13.112C3.327,13.093 3.327,13.074 3.331,13.056L3.647,11.682C3.663,11.611 3.726,11.558 3.804,11.548L3.804,11.545L6.839,11.545C6.846,11.545 6.854,11.545 6.86,11.546C6.939,11.556 6.995,11.63 6.994,11.71L6.994,11.714L6.678,13.085C6.661,13.163 6.583,13.22 6.494,13.22L6.113,13.22C6.1,13.22 6.086,13.225 6.075,13.233C6.064,13.241 6.056,13.253 6.052,13.266C5.7,14.46 5.223,15.282 4.594,15.775C4.058,16.195 3.399,16.391 2.517,16.391C1.725,16.391 1.191,16.136 0.738,15.633C0.14,14.967 -0.107,13.879 0.043,12.566C0.313,10.103 1.589,7.618 4.047,7.618ZM21.016,7.75C23.026,7.75 24.03,8.662 23.999,10.461C23.962,12.569 22.678,14.119 20.745,14.477C20.47,14.527 20.191,14.547 19.912,14.545L18.978,14.541C18.963,14.541 18.948,14.547 18.937,14.558C18.926,14.568 18.92,14.583 18.92,14.598C18.92,14.608 18.922,14.618 18.928,14.627C18.933,14.636 18.941,14.643 18.95,14.648L19.744,15.062C19.809,15.096 19.835,15.153 19.82,15.226C19.815,15.249 19.618,16.139 19.613,16.159C19.596,16.237 19.533,16.282 19.442,16.282L17.739,16.282C17.715,16.282 17.69,16.277 17.668,16.267C17.646,16.257 17.626,16.241 17.61,16.223C17.598,16.208 17.589,16.191 17.585,16.173C17.58,16.155 17.581,16.135 17.585,16.116L19.481,7.875C19.5,7.789 19.581,7.751 19.653,7.751L21.016,7.75ZM17.273,7.762C17.292,7.77 17.31,7.781 17.324,7.795C17.338,7.81 17.351,7.828 17.358,7.847C17.366,7.866 17.369,7.886 17.369,7.906L17.358,16.119C17.361,16.138 17.36,16.158 17.355,16.177C17.35,16.196 17.34,16.213 17.328,16.228C17.313,16.245 17.295,16.259 17.274,16.268C17.254,16.277 17.232,16.282 17.21,16.281L15.397,16.281C15.377,16.282 15.356,16.277 15.337,16.27C15.318,16.262 15.3,16.25 15.286,16.236C15.272,16.221 15.26,16.204 15.253,16.185C15.245,16.166 15.241,16.146 15.241,16.125L15.28,15.328C15.282,15.241 15.28,15.217 15.229,15.211L15.161,15.209L13.447,15.209C13.323,15.209 13.314,15.22 13.27,15.334L12.914,16.191C12.882,16.252 12.818,16.281 12.722,16.281L10.927,16.281C10.818,16.281 10.74,16.173 10.781,16.072L14.499,7.873C14.524,7.824 14.562,7.75 14.648,7.75L17.214,7.75C17.234,7.75 17.254,7.754 17.273,7.762ZM15.5,9.985C15.492,9.953 15.466,9.956 15.445,9.998C15.43,10.028 15.416,10.06 15.405,10.091L14.121,13.274C14.114,13.294 14.109,13.31 14.105,13.322C14.104,13.328 14.103,13.335 14.104,13.341C14.105,13.347 14.108,13.353 14.111,13.358C14.115,13.363 14.12,13.367 14.126,13.37C14.131,13.373 14.137,13.376 14.143,13.376L15.215,13.39C15.334,13.38 15.34,13.374 15.352,13.253C15.354,13.21 15.506,10.022 15.5,9.985ZM20.112,9.582C20.097,9.582 20.083,9.588 20.072,9.599C20.061,9.609 20.055,9.624 20.054,9.639C20.054,9.649 20.057,9.659 20.062,9.668C20.068,9.677 20.075,9.685 20.084,9.69C20.097,9.697 20.869,10.104 20.926,10.135C20.968,10.158 20.969,10.198 20.955,10.267C20.948,10.298 20.415,12.642 20.416,12.644C20.419,12.647 20.435,12.655 20.515,12.655L20.551,12.655C21.446,12.619 21.934,11.561 21.952,10.534C21.961,9.979 21.772,9.638 21.429,9.588L21.358,9.582L20.112,9.582Z",
  node: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z",
  figma: "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z",
  github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  discord: "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z",
};


                                        
const LINE = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  work: "M3 8h18v12H3zM9 8V5h6v3M3 13h18",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  users: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.3 2.9-6 6.5-6s6.5 2.7 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.3c2.3.8 3.5 2.7 3.5 5.7",
  send: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
  chat: "M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5",
  pencil: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  rocket:
    "M14.5 4.5C17 3 19.5 3 21 3c0 1.5 0 4-1.5 6.5L14 15l-5-5 5.5-5.5zM10 9H6l-3 4h4M15 14v4l-4 3v-4M7 15c-2 .5-3 2-3.5 5.5C7 20 8.5 19 9 17M16 8h.01",
  pen: "M12 3l6 8-3 6H9l-3-6zM12 17v4M10 21h4M12 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z",
  arrowLeft: "M19 12H5M11 6l-6 6 6 6",
  sun: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
};

function Icon({ name, className = "size-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} flex-none fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]`}
    >
      <path d={LINE[name]} />
    </svg>
  );
}

function BrandIcon({ name, className = "size-6" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} flex-none fill-current`}>
      <path d={BRAND[name]} />
    </svg>
  );
}

                                   

const NAV_LINKS = [
  { label: "خانه", href: "/", icon: "home" },
  { label: "کارهامون", href: "/projects", icon: "work" },
  { label: "خدمات", href: "/services", icon: "grid" },
  { label: "درباره ما", href: "/about", icon: "users" },
  { label: "تماس با ما", href: "/contact", icon: "send" },
];

                                                 
const GROUPS = [
  { id: "frontend", label: "فرانت‌اند" },
  { id: "languages", label: "زبان‌ها" },
  { id: "animation", label: "انیمیشن" },
  { id: "backend", label: "بک‌اند" },
  { id: "design", label: "طراحی" },
];

const SKILLS = [
  { name: "React", note: "رابط کاربری", icon: "react", group: "frontend" },
  { name: "Next.js", note: "توسعه وب", icon: "next", group: "frontend" },
  { name: "JavaScript", note: "زبان برنامه‌نویسی", icon: "js", group: "languages" },
  { name: "TypeScript", note: "کدنویسی ساخت‌یافته", icon: "ts", group: "languages" },
  { name: "Tailwind CSS", note: "استایل‌دهی", icon: "tailwind", group: "frontend" },
  { name: "GSAP", note: "موشن و انیمیشن", icon: "gsap", group: "animation" },
  { name: "Node.js", note: "توسعه سمت سرور", icon: "node", group: "backend" },
  { name: "Figma", note: "طراحی رابط", icon: "figma", group: "design" },
  { name: "UI/UX Design", note: "تجربه کاربری", line: "pen", group: "design" },
];

const DEFAULT_TEAM = [
  {
    name: "سام",
    role: "Frontend Developer",
    bio: "رابط کاربری را از جزئیات بصری تا رفتارهای تعاملی طراحی و پیاده‌سازی می‌کنم؛ با تمرکز روی سرعت، سادگی و تجربه‌ای روان.",
    photo: "/images/pfp1.jpg",
    socials: { github: "#", telegram: "#", discord: "#" },
  },
  {
    name: "مانی",
    role: "Fullstack Developer",
    bio: "بخش‌های مختلف محصول را به هم متصل می‌کنم؛ از منطق و قابلیت‌های سمت سرور تا پیاده‌سازی امکاناتی که یک وب‌سایت را کامل می‌کنند.",
    photo: "/images/pfp2.jpg",
    socials: { github: "#", telegram: "#", discord: "#" },
  },
];

const STEPS = [
  {
    title: "مشاوره و بررسی ایده",
    icon: "chat",
    text: "قبل از شروع، درباره‌ی ایده، نیازها و مخاطبان صحبت می‌کنیم تا بدانیم دقیقاً چه چیزی باید ساخته شود و موفقیت پروژه چه شکلی دارد.",
    outputs: ["هدف و مخاطب", "دامنه‌ی کار", "برآورد زمان"],
  },
  {
    title: "طراحی و برنامه‌ریزی",
    icon: "pencil",
    text: "صفحه‌ها، ساختار محتوا و مسیر حرکت کاربر را مشخص می‌کنیم؛ بعد ظاهر و تجربه‌ی کاربری را طوری طراحی می‌کنیم که هم روشن باشد و هم کاربردی.",
    outputs: ["ساختار صفحه‌ها", "طراحی رابط", "برنامه‌ی اجرا"],
  },
  {
    title: "توسعه و پیاده‌سازی",
    icon: "code",
    text: "طرح نهایی را به وب‌سایتی واقعی تبدیل می‌کنیم؛ از پیاده‌سازی رابط و انیمیشن‌ها تا توسعه‌ی قابلیت‌هایی که پروژه به آن‌ها نیاز دارد.",
    outputs: ["فرانت‌اند", "انیمیشن", "بک‌اند"],
  },
  {
    title: "تحویل و پشتیبانی",
    icon: "rocket",
    text: "پیش از انتشار، بخش‌های مختلف را بررسی و اصلاح می‌کنیم. بعد از تحویل هم برای رفع ایرادها و تغییرات موردنیاز، در کنار پروژه می‌مانیم.",
    outputs: ["انتشار", "تحویل نهایی", "پشتیبانی"],
  },
];

const SOCIAL_LABEL = { github: "GitHub", telegram: "Telegram", discord: "Discord" };

                                             
const SHADES = [
  "var(--color-primary)",
  "color-mix(in srgb, var(--color-primary) 64%, var(--color-text))",
  "color-mix(in srgb, var(--color-primary) 40%, var(--color-text))",
  "color-mix(in srgb, var(--color-primary) 55%, var(--color-bg))",
  "var(--color-muted)",
];

const toFa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

                                            

const GLASS =
  "border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_72%,transparent)] backdrop-blur-md";
                                   
const PANEL =
  "border border-transparent [background:linear-gradient(var(--color-surface),var(--color-surface))_padding-box,linear-gradient(140deg,color-mix(in_srgb,var(--color-primary)_65%,transparent),var(--color-border)_38%,color-mix(in_srgb,var(--color-primary)_22%,transparent))_border-box]";
                                                                    
const SPOT =
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 before:[background-image:radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),color-mix(in_srgb,var(--color-primary)_16%,transparent),transparent_70%)]";
const ACCENT =
  "bg-clip-text text-transparent [background-image:linear-gradient(110deg,var(--color-primary),color-mix(in_srgb,var(--color-primary)_55%,var(--color-text)))]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";
const CONTAINER = "mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8";

                                                  

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

   
                                                                                 
                                                                                       
                                                                
   
function Magnetic({ children, strength = 0.35, radius = 55, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const inner = el.querySelector("[data-magnet-inner]");
      let near = false;
      const targets = () => [el, inner].filter(Boolean);

      const release = () => {
        if (!near) return;
        near = false;
        gsap.to(targets(), { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
      };
      const move = (event) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2 - Number(gsap.getProperty(el, "x"));
        const cy = rect.top + rect.height / 2 - Number(gsap.getProperty(el, "y"));
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        if (Math.hypot(dx, dy) < Math.max(rect.width, rect.height) / 2 + radius) {
          near = true;
          gsap.to(el, { x: dx * strength * 0.12, y: dy * strength * 0.12, duration: 0.65, ease: "power2.out", overwrite: "auto" });
          if (inner) gsap.to(inner, { x: dx * strength * 0.04, y: dy * strength * 0.04, duration: 0.65, ease: "power2.out", overwrite: "auto" });
        } else {
          release();
        }
      };

      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", release);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", release);
        gsap.set(targets(), { clearProps: "transform" });
      };
    });
    return () => mm.revert();
  }, [strength, radius]);

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}

function Logo({ className = "", onDark = false }) {
  const id = useId().replace(/:/g, "");
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-9 flex-none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "color-mix(in srgb, var(--color-primary) 55%, white)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-primary)" }} />
          </linearGradient>
        </defs>
        <path
          d="M33 8H15L9 14.5 15 20h11l6 5.5-6 5.5H7"
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="6"
          strokeLinejoin="miter"
        />
      </svg>
      <span className={`text-[19px] font-bold tracking-[0.3em] ${onDark ? "text-[var(--color-on-primary)]" : "text-[var(--color-text)]"}`}>SIRYX</span>
    </span>
  );
}

function Eyebrow({ children }) {
  return (
    <p
      className={`${GLASS} inline-flex min-h-8 items-center gap-2.5 rounded-full px-4 text-[13px] text-[var(--color-text)]`}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-[var(--color-primary)]" />
      {children}
    </p>
  );
}

function Heading({ as: Tag = "h2", children, accent, className = "" }) {
  return (
    <Tag
      className={`font-lalezar font-normal leading-[1.45] text-[var(--color-text)] text-[clamp(32px,4.2vw,50px)] ${className}`}
    >
      {children} <span className={ACCENT}>{accent}</span>
    </Tag>
  );
}

function Bar() {
  return <span aria-hidden="true" className="block h-[3px] w-12 rounded-full bg-[var(--color-primary)]" />;
}

function Media({ src, alt = "", sizes, priority, fallback }) {
  if (isValidElement(src)) return src;
  if (typeof src === "string" && src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  return fallback;
}

                              

function ThemeToggle({ onToggle }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const read = () => setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    if (onToggle) return onToggle(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "تغییر به تم تاریک" : "تغییر به تم روشن"}
      className={`${GLASS} ${FOCUS} relative flex h-10 w-[72px] flex-none cursor-pointer items-center rounded-full p-1`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 size-8 rounded-full bg-[var(--color-primary)] transition-all duration-300 ${
          theme === "light" ? "left-1" : "left-[calc(100%-2.25rem)]"
        }`}
      />
      <span
        className={`relative z-10 flex size-8 items-center justify-center transition-colors duration-300 ${
          theme === "light" ? "text-[var(--color-on-primary)]" : "text-[var(--color-muted)]"
        }`}
      >
        <Icon name="sun" className="size-[18px]" />
      </span>
      <span
        className={`relative z-10 ms-auto flex size-8 items-center justify-center transition-colors duration-300 ${
          theme === "dark" ? "text-[var(--color-on-primary)]" : "text-[var(--color-muted)]"
        }`}
      >
        <Icon name="moon" className="size-[18px]" />
      </span>
    </button>
  );
}

                               

function Nav({ links, activeHref, logo, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg)_80%,transparent)] backdrop-blur-xl">
                                
      <span
        aria-hidden="true"
        data-progress
        className="pointer-events-none absolute right-0 bottom-[-1px] left-0 h-[2px] origin-right bg-[var(--color-primary)]"
        style={{ transform: "scaleX(0)" }}
      />
      <div dir="ltr" className={`${CONTAINER} flex h-[68px] items-center justify-between gap-4`}>
        <Link href="/" aria-label="SIRYX – صفحه‌ی اصلی" className={`${FOCUS} rounded-lg`}>
          {logo ?? <Logo />}
        </Link>

        <nav aria-label="منوی اصلی" className="hidden md:block">
          <ul dir="rtl" className="flex items-center gap-1 lg:gap-3">
            {links.map(({ label, href, icon }) => {
              const active = href === activeHref;
              return (
                <li key={href}>
                  <Magnetic strength={0.28} radius={34}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`group ${FOCUS} relative flex items-center gap-2 px-3 py-2 text-[14px] font-medium transition-colors duration-300 ${
                        active
                          ? "text-[var(--color-primary)]"
                          : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                      }`}
                    >
                      {label}
                      <Icon name={icon} className="size-[18px]" />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 -bottom-4 h-0.5 rounded-full bg-[var(--color-primary)] transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                        }`}
                      />
                    </Link>
                  </Magnetic>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.4} radius={40}>
            <ThemeToggle onToggle={onToggleTheme} />
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="about-mobile-menu"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            className={`${GLASS} ${FOCUS} flex size-10 cursor-pointer items-center justify-center rounded-full text-[var(--color-text)] md:hidden`}
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="about-mobile-menu"
          aria-label="منوی موبایل"
          className="border-t border-[var(--color-border)] bg-[var(--color-bg)] md:hidden"
        >
          <ul dir="rtl" className={`${CONTAINER} grid gap-1 py-3`}>
            {links.map(({ label, href, icon }) => {
              const active = href === activeHref;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`${FOCUS} flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium ${
                      active
                        ? "bg-[var(--color-secondary)] text-[var(--color-primary)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-secondary)]"
                    }`}
                  >
                    <Icon name={icon} className="size-5" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

                                                                 

function HeroScene() {
  const id = useId().replace(/:/g, "");
  const keys = Array.from({ length: 3 }, (_, row) => Array.from({ length: 14 }, (_, col) => ({ row, col })));
  return (
    <svg
      viewBox="0 0 1000 640"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="میز کار استودیو"
      className="size-full"
      style={{
        direction: "ltr",
        "--s0": "color-mix(in srgb, var(--color-primary) 7%, black)",
        "--s1": "color-mix(in srgb, var(--color-primary) 15%, black)",
        "--s2": "color-mix(in srgb, var(--color-primary) 26%, black)",
        "--s3": "color-mix(in srgb, var(--color-primary) 42%, black)",
        "--hi": "color-mix(in srgb, var(--color-primary) 55%, white)",
      }}
    >
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--s2)" }} />
          <stop offset=".55" style={{ stopColor: "var(--s1)" }} />
          <stop offset="1" style={{ stopColor: "var(--s0)" }} />
        </linearGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--s1)" }} />
          <stop offset="1" style={{ stopColor: "var(--s0)" }} />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--s2)" }} />
          <stop offset="1" style={{ stopColor: "var(--s0)" }} />
        </linearGradient>
        <radialGradient id={`${id}v`} cx=".4" cy=".45" r=".75">
          <stop offset=".55" stopColor="black" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity=".6" />
        </radialGradient>
        <filter id={`${id}f`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <g data-depth="4">
      <rect x="-60" y="-40" width="1120" height="720" fill={`url(#${id}w)`} />
      <ellipse cx="170" cy="70" rx="380" ry="270" fill={`url(#${id}b)`} />
      <ellipse cx="410" cy="330" rx="280" ry="180" fill={`url(#${id}b)`} opacity=".5" />

      </g>
      <g data-depth="9">
                   
      <g transform="translate(600 62)">
        <rect width="150" height="236" rx="5" style={{ fill: "var(--s0)", stroke: "var(--s3)" }} />
        {["DREAM", "DESIGN", "DEVELOP"].map((word, i) => (
          <text
            key={word}
            x="16"
            y={62 + i * 58}
            fontSize="31"
            fontWeight="800"
            textLength="118"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Arial, sans-serif"
            style={{ fill: "var(--hi)", opacity: 0.8 }}
          >
            {word}
          </text>
        ))}
        <rect x="16" y="206" width="54" height="5" rx="2" style={{ fill: "var(--color-primary)" }} />
      </g>

                             
      <rect x="60" y="176" width="430" height="8" rx="2" style={{ fill: "var(--s3)" }} />
      <rect x="60" y="186" width="430" height="3" filter={`url(#${id}f)`} style={{ fill: "var(--color-primary)" }} />
      <rect x="60" y="185" width="430" height="2" style={{ fill: "var(--color-primary)", opacity: 0.9 }} />
      {[
        [110, 4],
        [180, 0],
        [262, 8],
      ].map(([x, lift], i) => (
        <g key={x}>
          <rect x={x - 14} y={134 - lift} width="28" height={42 + lift} rx="9" style={{ fill: "var(--s2)", stroke: "var(--s3)" }} />
          <circle cx={x} cy={124 - lift} r={12 + (i % 2) * 2} style={{ fill: "var(--s2)", stroke: "var(--s3)" }} />
          <path d={`M${x - 12} ${120 - lift}a12 12 0 0124 0`} style={{ stroke: "var(--color-primary)", opacity: 0.5 }} fill="none" strokeWidth="2" />
        </g>
      ))}
      <rect x="330" y="150" width="44" height="26" rx="4" style={{ fill: "var(--s1)", stroke: "var(--s3)" }} />
      <rect x="346" y="128" width="36" height="22" rx="4" style={{ fill: "var(--s2)", stroke: "var(--s3)" }} />
      <rect x="410" y="156" width="26" height="20" rx="4" style={{ fill: "var(--s2)" }} />
      <path d="M423 156c-8-16-18-20-24-18 6 2 10 8 12 18M423 156c4-18 14-26 24-26-8 6-12 14-12 26" style={{ fill: "var(--s3)" }} />

      </g>
      <g data-depth="14">
                     
      <ellipse cx="410" cy="470" rx="230" ry="26" filter={`url(#${id}f)`} style={{ fill: "var(--color-primary)", opacity: 0.35 }} />
      <g transform="translate(230 238)">
        <rect x="170" y="196" width="20" height="40" style={{ fill: "var(--s2)" }} />
        <rect x="120" y="232" width="120" height="8" rx="4" style={{ fill: "var(--s3)" }} />
        <rect width="360" height="204" rx="10" style={{ fill: "var(--s2)", stroke: "var(--s3)" }} strokeWidth="2" />
        <rect x="10" y="10" width="340" height="176" rx="4" fill={`url(#${id}s)`} />
        <rect x="10" y="10" width="340" height="176" rx="4" fill={`url(#${id}b)`} opacity=".35" />
        {[28, 44, 60].map((y, i) => (
          <rect key={y} x="26" y={y} width={44 - i * 8} height="4" rx="2" style={{ fill: "var(--s3)" }} />
        ))}
        <g transform="translate(142 56) scale(2.2)">
          <path data-pulse d="M33 8H15L9 14.5 15 20h11l6 5.5-6 5.5H7" fill="none" strokeWidth="9" filter={`url(#${id}f)`} style={{ stroke: "var(--color-primary)" }} />
          <path d="M33 8H15L9 14.5 15 20h11l6 5.5-6 5.5H7" fill="none" strokeWidth="5" style={{ stroke: "var(--hi)" }} />
        </g>
      </g>

                 
      <rect x="-60" y="470" width="1120" height="190" fill={`url(#${id}d)`} />
      <rect x="-60" y="469" width="1120" height="2" style={{ fill: "var(--color-primary)", opacity: 0.4 }} />

      </g>
      <g data-depth="22">
                    
      <g transform="translate(246 500) skewX(-22)">
        <rect x="-8" y="-6" width="316" height="62" rx="8" filter={`url(#${id}f)`} style={{ fill: "var(--color-primary)", opacity: 0.35 }} />
        <rect x="-8" y="-6" width="316" height="62" rx="8" style={{ fill: "var(--s1)", stroke: "var(--s3)" }} />
        {keys.flat().map(({ row, col }) => (
          <rect data-key key={`${row}-${col}`} x={col * 22} y={row * 18} width="18" height="12" rx="3" style={{ fill: "var(--color-primary)", opacity: 0.7 - row * 0.1 }} />
        ))}
      </g>
      <rect x="596" y="508" width="26" height="38" rx="12" style={{ fill: "var(--s2)", stroke: "var(--color-primary)" }} strokeOpacity=".6" />

                   
      <g>
        <rect x="104" y="456" width="40" height="14" rx="4" style={{ fill: "var(--s3)" }} />
        <rect x="122" y="372" width="4" height="86" style={{ fill: "var(--s3)" }} />
        <path d="M80 392a44 44 0 0188 0" fill="none" strokeWidth="8" style={{ stroke: "var(--s3)" }} />
        <rect x="70" y="386" width="20" height="44" rx="9" style={{ fill: "var(--s2)", stroke: "var(--color-primary)" }} strokeOpacity=".6" />
        <rect x="158" y="386" width="20" height="44" rx="9" style={{ fill: "var(--s2)", stroke: "var(--color-primary)" }} strokeOpacity=".6" />
      </g>

      </g>
      <g data-depth="18">
                   
      <g transform="translate(120 0)">
      <path d="M690 640V340Q690 196 790 196Q890 196 890 340V640Z" style={{ fill: "var(--s1)", stroke: "var(--s3)" }} strokeWidth="2" />
      <path d="M790 220V640" style={{ stroke: "var(--s3)" }} strokeWidth="2" />
      <path d="M690 340Q690 196 790 196" fill="none" strokeWidth="3" style={{ stroke: "var(--color-primary)", opacity: 0.5 }} />
      </g>

      </g>
      <g data-depth="30">
                  
      <g style={{ fill: "var(--s3)" }}>
        {[-40, -18, 6, 28, 50].map((angle) => (
          <ellipse key={angle} cx="44" cy="560" rx="14" ry="62" transform={`rotate(${angle} 44 640)`} />
        ))}
      </g>

      </g>
      <g data-depth="40">
      {[
        [320, 100, 2],
        [520, 220, 1.6],
        [640, 400, 2.2],
        [140, 260, 1.6],
        [460, 80, 1.4],
      ].map(([x, y, r]) => (
        <circle data-dust key={`${x}-${y}`} cx={x} cy={y} r={r} style={{ fill: "var(--hi)", opacity: 0.5 }} />
      ))}

      </g>
      <rect width="1000" height="640" fill={`url(#${id}v)`} />
    </svg>
  );
}

function Portrait({ variant = 0 }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="size-full"
      style={{
        "--p0": "color-mix(in srgb, var(--color-primary) 10%, black)",
        "--p1": "color-mix(in srgb, var(--color-primary) 24%, black)",
        "--p2": "color-mix(in srgb, var(--color-primary) 46%, black)",
        "--skin": "color-mix(in srgb, var(--color-primary) 22%, #b08a78)",
      }}
    >
      <defs>
        <radialGradient id={`${id}g`} cx=".55" cy=".35" r=".7">
          <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.45 }} />
          <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--p2)" }} />
          <stop offset="1" style={{ stopColor: "var(--p0)" }} />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${id}g)`} />
      <path d="M10 500C10 405 90 372 200 362c110 10 190 43 190 138z" fill={`url(#${id}h)`} />
      <path d="M150 366c10 34 40 52 50 52s40-18 50-52c-30 8-70 8-100 0z" style={{ fill: "var(--p0)" }} />
      <rect x="172" y="300" width="56" height="74" rx="22" style={{ fill: "var(--skin)", opacity: 0.85 }} />
      <ellipse cx="200" cy="228" rx="74" ry="92" style={{ fill: "var(--skin)", opacity: 0.9 }} />
      <ellipse cx="200" cy="228" rx="74" ry="92" fill={`url(#${id}h)`} opacity=".45" />
      {variant === 0 ? (
        <path d="M120 218c-10-90 40-130 96-124 56 6 84 52 66 124-6-40-22-62-52-70-34 8-72 26-110 70z" style={{ fill: "var(--p0)" }} />
      ) : (
        <path d="M126 210c-6-72 30-120 84-118 52 2 82 44 66 118-10-34-26-52-58-58-30 6-62 20-92 58z" style={{ fill: "var(--p0)" }} />
      )}
      <path d="M126 210c-6-72 30-120 84-118" fill="none" strokeWidth="3" style={{ stroke: "var(--color-primary)", opacity: 0.55 }} />
    </svg>
  );
}

function MountainScene() {
  const id = useId().replace(/:/g, "");
  const stars = [
    [90, 40], [210, 70], [330, 30], [470, 90], [590, 36], [700, 80], [820, 28], [930, 66], [1040, 40], [1130, 84], [150, 120], [760, 130], [980, 120], [400, 50],
  ];
  return (
    <svg
      viewBox="0 0 1200 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="size-full"
      style={{
        "--m0": "color-mix(in srgb, var(--color-primary) 8%, black)",
        "--m1": "color-mix(in srgb, var(--color-primary) 16%, black)",
        "--m2": "color-mix(in srgb, var(--color-primary) 28%, black)",
        "--m3": "color-mix(in srgb, var(--color-primary) 44%, black)",
      }}
    >
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--m0)" }} />
          <stop offset="1" style={{ stopColor: "var(--m2)" }} />
        </linearGradient>
        <radialGradient id={`${id}m`}>
          <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--m1)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--m1)", stopOpacity: 0.9 }} />
        </linearGradient>
      </defs>
      <rect x="-60" y="-20" width="1320" height="360" fill={`url(#${id}s)`} />
      <ellipse cx="560" cy="120" rx="420" ry="190" fill={`url(#${id}m)`} />
      {stars.map(([x, y], i) => (
        <circle key={i} data-star cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.2} style={{ fill: "var(--color-on-primary)", opacity: 0.7 }} />
      ))}
      <g data-depth="8"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 230L110 170 190 210 300 120 410 214 480 180 600 230V320H0z" style={{ fill: "var(--m3)" }} opacity=".7" /></g></g>
      <g data-depth="14"><g transform="translate(-24 -13) scale(1.04)"><path d="M380 240L520 150 610 200 720 110 840 206 930 160 1060 220 1200 170V320H380z" style={{ fill: "var(--m3)" }} opacity=".8" /></g></g>
      <g data-depth="20"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 270L130 214 250 262 380 190 500 270 640 220 780 276 920 214 1060 268 1200 226V320H0z" style={{ fill: "var(--m2)" }} /></g></g>
      <g data-depth="26"><g transform="translate(-24 -13) scale(1.04)"><path d="M0 300L180 262 360 296 560 252 760 298 980 258 1200 296V320H0z" style={{ fill: "var(--m0)" }} /></g></g>
      <rect y="230" width="1200" height="90" fill={`url(#${id}f)`} />
    </svg>
  );
}

                                   

function Hero({ image, projectsHref = "/projects" }) {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-20 pb-14 lg:pt-24 lg:pb-20">
      <div className={CONTAINER}>
        <div
          data-reveal
          data-parallax
          className="relative isolate overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-[var(--color-secondary)] shadow-[0_40px_90px_-50px_var(--color-primary)] lg:flex lg:min-h-[490px] lg:items-center"
        >
          <div
            data-hero-media
            className="relative aspect-[16/11] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent)] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[66%] lg:[mask-image:linear-gradient(to_right,black_64%,transparent_90%)]"
          >
            <div data-hero-zoom className="absolute inset-0">
              <div data-depth="8" className="absolute inset-[-3%]">
                <Media
                  src={image}
                  alt="میز کار استودیو SIRYX"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  priority
                  fallback={<HeroScene />}
                />
              </div>
            </div>
          </div>

          <div data-hero-copy className="relative z-10 px-6 pt-2 pb-9 sm:px-10 lg:w-[46%] lg:py-14 lg:ps-14 lg:pe-4">
            <div data-item>
              <Eyebrow>درباره ما</Eyebrow>
            </div>
            <h1
              id="about-title"
              className="mt-5 text-[clamp(38px,5.4vw,62px)] font-extrabold leading-[1.2] text-[var(--color-text)]"
            >
              <span className="-my-2 inline-block overflow-hidden py-2 align-bottom">
                <span data-word className="inline-block">ما</span>
              </span>{" "}
              <span className="-my-2 inline-block overflow-hidden py-2 align-bottom">
                <span data-word className="inline-block">کی</span>
              </span>{" "}
              <span className="-my-2 inline-block overflow-hidden py-2 align-bottom">
                <span data-word className={`inline-block ${ACCENT}`}>هستیم؟</span>
              </span>
            </h1>
            <div data-item className="mt-5 max-w-[34rem] space-y-4 text-[15px] leading-8 text-[var(--color-muted)] sm:text-base">
              <p>
                <span dir="ltr" className="font-semibold text-[var(--color-text)]">SIRYX</span>{" "}
                یک تیم دونفره برای طراحی و توسعه‌ی وب است. ایده‌ها را فقط به یک ظاهر زیبا محدود نمی‌کنیم؛ آن‌ها را به وب‌سایت‌هایی تبدیل می‌کنیم که هدف مشخصی دارند، درست کار می‌کنند و استفاده از آن‌ها ساده است.
              </p>
              <p>
                از اولین طرح تا آخرین جزئیات اجرا، خودمان در تمام مراحل پروژه حضور داریم. نتیجه باید هم از نظر بصری منسجم باشد و هم در عمل، سریع و قابل‌اعتماد کار کند.
              </p>
            </div>
            <div data-item className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.4} radius={90}>
                <a
                  href="#skills"
                  className={`group ${FOCUS} inline-flex min-h-12 items-center rounded-full bg-[var(--color-primary)] px-7 text-[15px] font-bold text-[var(--color-on-primary)] shadow-[0_10px_30px_-12px_var(--color-primary)] transition-[filter,box-shadow] duration-300 hover:shadow-[0_14px_36px_-10px_var(--color-primary)] hover:brightness-110`}
                >
                  <span data-magnet-inner className="inline-flex items-center gap-3">
                    آشنایی با ما
                    <Icon name="arrowLeft" className="size-5 transition-transform duration-300 group-hover:-translate-x-1" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={0.4} radius={90}>
                <Link
                  href={projectsHref}
                  className={`${FOCUS} inline-flex min-h-12 items-center rounded-full border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_60%,transparent)] px-6 text-[15px] font-semibold text-[var(--color-text)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]`}
                >
                  <span data-magnet-inner>کارهامون</span>
                </Link>
              </Magnetic>
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 700 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-0 bottom-0 hidden h-20 w-[58%] fill-none lg:block"
          >
            <defs>
              <linearGradient id="about-curve" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" style={{ stopColor: "var(--color-primary)", stopOpacity: 0 }} />
                <stop offset="1" style={{ stopColor: "var(--color-primary)", stopOpacity: 0.7 }} />
              </linearGradient>
            </defs>
            <path d="M0 92C150 92 230 46 370 46S570 24 700 8" stroke="url(#about-curve)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </section>
  );
}

                                                                          
function SkillTile({ name, note, icon, line }) {
  return (
    <span
      className={`${GLASS} inline-flex h-[var(--logoloop-logoHeight)] items-center gap-3 rounded-2xl px-4 transition duration-300 group-hover/item:border-[var(--color-primary)] group-hover/item:shadow-[0_14px_34px_-18px_var(--color-primary)]`}
    >
      <span
        aria-hidden="true"
        className="flex size-9 flex-none items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--color-primary)_14%,transparent)] text-[var(--color-primary)] transition-colors duration-300 group-hover/item:bg-[var(--color-primary)] group-hover/item:text-[var(--color-on-primary)]"
      >
        {icon ? <BrandIcon name={icon} className="size-[18px]" /> : <Icon name={line} className="size-[18px]" />}
      </span>
      <span className="grid text-start">
        <span className="text-[14px] leading-tight font-bold whitespace-nowrap text-[var(--color-text)]">{name}</span>
        <span className="text-[11px] leading-tight whitespace-nowrap text-[var(--color-muted)]">{note}</span>
      </span>
    </span>
  );
}

                                                 

const DONUT_R = 88;
const DONUT_C = 2 * Math.PI * DONUT_R;
const DONUT_GAP = 7;

function StackChart({ skills }) {
  const rootRef = useRef(null);
  const centerRef = useRef(null);
  const stripRef = useRef(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const visible = useInView(rootRef);

  const segments = useMemo(() => {
    let start = 0;
    return GROUPS.map((group) => ({ ...group, tools: skills.filter((skill) => skill.group === group.id) }))
      .filter((group) => group.tools.length)
      .map((group, index) => {
        const length = (group.tools.length / skills.length) * DONUT_C;
        const segment = { ...group, start, length: Math.max(0, length - DONUT_GAP), shade: SHADES[index % SHADES.length] };
        start += length;
        return segment;
      });
  }, [skills]);

  useEffect(() => {
    if (!auto || !visible || prefersReducedMotion()) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % segments.length), 3200);
    return () => clearInterval(timer);
  }, [auto, visible, segments.length]);

  useEffect(() => {
    const el = centerRef.current;
    if (!el || prefersReducedMotion()) return;
    const tween = gsap.fromTo(el.children, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power3.out" });
    const strip = stripRef.current;
    const tiles = gsap.fromTo(strip ? strip.children : [], { autoAlpha: 0, y: 12, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.07, ease: "back.out(1.6)", clearProps: "transform" });
    return () => {
      tween.kill();
      tiles.kill();
    };
  }, [active]);

  const pick = (index) => {
    setAuto(false);
    setActive(index);
  };
  const current = segments[active] ?? segments[0];

  return (
    <div
      ref={rootRef}
      data-reveal
      data-chart
      data-spot
      onPointerEnter={() => setAuto(false)}
      className={`${PANEL} ${SPOT} relative grid gap-6 rounded-[28px] p-5 sm:p-7 md:grid-cols-[auto_1fr] md:items-center md:gap-x-9`}
    >
      <div className="relative mx-auto size-[230px] sm:size-[250px]">
        <svg viewBox="0 0 220 220" role="img" aria-label="نمودار ترکیب مهارت‌ها بر اساس دسته" className="size-full -rotate-90">
          <circle cx="110" cy="110" r={DONUT_R} fill="none" strokeWidth="24" style={{ stroke: "var(--color-border)", opacity: 0.45 }} />
          {segments.map((segment, index) => {
            const on = index === active;
            return (
              <circle
                key={segment.id}
                data-seg
                data-len={segment.length}
                cx="110"
                cy="110"
                r={DONUT_R}
                fill="none"
                strokeDasharray={`${segment.length} ${DONUT_C - segment.length}`}
                strokeDashoffset={-(segment.start + DONUT_GAP / 2)}
                onPointerEnter={() => pick(index)}
                onClick={() => pick(index)}
                className="cursor-pointer"
                style={{
                  stroke: segment.shade,
                  strokeWidth: on ? 32 : 24,
                  opacity: on ? 1 : 0.55,
                  transition: "stroke-width .35s ease, opacity .35s ease",
                }}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div ref={centerRef} className="text-center">
            <p className="text-[20px] font-extrabold text-[var(--color-text)]">{current.label}</p>
            <p className="mt-1 text-[13px] text-[var(--color-muted)]">{toFa(current.tools.length)} ابزار</p>
          </div>
        </div>
      </div>

      <ul className="grid gap-2">
        {segments.map((segment, index) => {
          const on = index === active;
          return (
            <li key={segment.id}>
              <button
                type="button"
                onClick={() => pick(index)}
                onPointerEnter={() => pick(index)}
                onFocus={() => pick(index)}
                aria-pressed={on}
                className={`${FOCUS} w-full cursor-pointer rounded-2xl border px-4 py-2.5 text-start transition duration-300 ${
                  on
                    ? "border-[var(--color-primary)] bg-[color-mix(in_srgb,var(--color-primary)_9%,transparent)]"
                    : "border-[var(--color-border)] hover:border-[color-mix(in_srgb,var(--color-primary)_55%,var(--color-border))]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-3 flex-none rounded-full" style={{ background: segment.shade }} />
                  <span className={`flex-1 text-[15px] font-semibold transition-colors ${on ? "text-[var(--color-text)]" : "text-[var(--color-muted)]"}`}>
                    {segment.label}
                  </span>
                  <span className="text-[13px] tabular-nums text-[var(--color-muted)]">{toFa(Math.round((segment.tools.length / skills.length) * 100))}٪</span>
                </span>
                <span aria-hidden="true" className="mt-2 block h-1 overflow-hidden rounded-full bg-[var(--color-border)]">
                  <span
                    className="block h-full rounded-full transition-[width,opacity] duration-700 ease-out"
                    style={{ width: `${(segment.tools.length / skills.length) * 100}%`, background: segment.shade, opacity: on ? 1 : 0.35 }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

                                                                                      
      <div className="border-t border-[var(--color-border)] pt-5 md:col-span-2">
        <p className="mb-3 text-[13px] text-[var(--color-muted)]">
          ابزارهای دسته‌ی <span className="font-semibold text-[var(--color-text)]">{current.label}</span>
        </p>
        <ul ref={stripRef} className="flex min-h-[58px] flex-wrap gap-2.5">
          {current.tools.map((tool) => (
            <li
              key={tool.name}
              dir="ltr"
              className="flex items-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-primary)_6%,transparent)] py-2 ps-2.5 pe-4"
            >
              <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--color-primary)_16%,transparent)] text-[var(--color-primary)]">
                {tool.icon ? <BrandIcon name={tool.icon} className="size-[17px]" /> : <Icon name={tool.line} className="size-[17px]" />}
              </span>
              <span className="grid text-start leading-tight">
                <span className="text-[13px] font-bold text-[var(--color-text)]">{tool.name}</span>
                <span className="text-[11px] text-[var(--color-muted)]">{tool.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Skills({ skills }) {
  const rowA = useMemo(() => skills.map((skill) => ({ node: <SkillTile {...skill} />, title: skill.name, ariaLabel: skill.name })), [skills]);
  const rowB = useMemo(() => [...rowA].reverse(), [rowA]);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-12 lg:py-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 60 100"
        className="pointer-events-none absolute top-24 left-0 hidden h-24 w-12 fill-none stroke-[var(--color-primary)] 2xl:block"
      >
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${6 + i * 16} 96L${38 + i * 16} 4`} strokeWidth="5" opacity={0.55 - i * 0.18} />
        ))}
      </svg>

      <div className={CONTAINER}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:gap-14">
          <div data-reveal className="space-y-5">
            <Eyebrow>مهارت‌های ما</Eyebrow>
            <Heading as="h2" accent="به کار می‌بریم">
              ابزارهایی که
            </Heading>
            <p className="max-w-sm text-[15px] leading-8 text-[var(--color-muted)]">
              برای هر پروژه سراغ ابزارهایی می‌رویم که واقعاً به حل مسئله کمک می‌کنند. انتخاب فناوری برای ما یک هدف نیست؛ راهی است برای ساخت محصولی بهتر، سریع‌تر و قابل‌نگهداری‌تر.
            </p>
            <p className="max-w-sm text-[13px] leading-7 text-[var(--color-muted)]">
              دسته‌ها را انتخاب کنید و با ابزارهایی که در بخش‌های مختلف کار استفاده می‌کنیم آشنا شوید.
            </p>
            <Bar />
          </div>
          <StackChart skills={skills} />
        </div>

        <div
          data-reveal
          dir="ltr"
          className={`${PANEL} relative mt-12 overflow-hidden rounded-[28px] py-4 sm:py-5`}
        >
          <LogoLoop
            logos={rowA}
            speed={70}
            direction="left"
            logoHeight={60}
            gap={18}
            hoverSpeed={14}
            magnify={0.35}
            fadeOutWidth={0.1}
            ariaLabel="مهارت‌ها و ابزارهای ما"
          />
          <div aria-hidden="true" className="-mt-3">
            <LogoLoop
              logos={rowB}
              speed={55}
              direction="right"
              logoHeight={60}
              gap={18}
              hoverSpeed={14}
              magnify={0.35}
              fadeOutWidth={0.1}
              ariaLabel="مهارت‌ها و ابزارهای ما (تکرار)"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member, variant }) {
  const { name, role, bio, photo, socials = {} } = member;
  return (
    <article
      data-item
      data-tilt
      data-spot
      className={`${PANEL} ${SPOT} group relative flex overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-[0_30px_70px_-40px_var(--color-primary)]`}
    >
      <svg aria-hidden="true" viewBox="0 0 60 60" className="pointer-events-none absolute top-0 left-0 z-10 size-14 fill-none stroke-[var(--color-primary)]">
        <path d="M1 60V26Q1 1 26 1H60" strokeWidth="1.5" />
      </svg>

      <div className="relative min-h-[230px] w-[44%] flex-none self-stretch overflow-hidden [mask-image:linear-gradient(to_left,black_72%,transparent)]">
        <div data-tilt-inner className="absolute inset-[-6%]">
          <Media
            src={photo}
            alt={`تصویر ${name}`}
            sizes="(min-width: 1024px) 18vw, 40vw"
            fallback={<Portrait variant={variant} />}
          />
        </div>
      </div>

      <div className="relative flex min-w-0 flex-1 flex-col justify-center gap-1 py-6 pe-5 ps-3 sm:pe-7">
        <h3 className="text-[22px] font-extrabold text-[var(--color-text)]">{name}</h3>
        <p
          dir="ltr"
          className="mt-1 self-start rounded-full border border-[color-mix(in_srgb,var(--color-primary)_40%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-primary)_9%,transparent)] px-3 py-0.5 text-[12px] font-medium text-[var(--color-primary)]"
        >
          {role}
        </p>
        <p className="mt-3 text-[13px] leading-7 text-[var(--color-muted)]">{bio}</p>
        <ul dir="ltr" className="mt-4 flex items-center gap-2.5 self-start">
          {Object.keys(SOCIAL_LABEL)
            .filter((key) => socials[key])
            .map((key) => (
              <li key={key}>
                <Magnetic strength={0.55} radius={44}>
                  <a
                    href={socials[key]}
                    aria-label={`${SOCIAL_LABEL[key]} ${name}`}
                    {...(socials[key].startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${FOCUS} flex size-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] transition-colors duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]`}
                  >
                    <BrandIcon name={key} className="size-[17px]" />
                  </a>
                </Magnetic>
              </li>
            ))}
        </ul>
      </div>
    </article>
  );
}

function Team({ team }) {
  return (
    <section id="team" aria-labelledby="team-title" className="py-12 lg:py-16">
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)] lg:gap-14`}>
        <div data-reveal className="space-y-5 lg:order-2">
          <Eyebrow>اعضای تیم</Eyebrow>
          <Heading as="h2" accent="ما">
            تیم
          </Heading>
          <p className="max-w-xs text-[15px] leading-8 text-[var(--color-muted)]">ما دو نفر با دو تخصص مکمل هستیم؛ از طراحی و تجربه‌ی کاربری تا توسعه و اجرای فنی، هر بخش را با مسئولیت‌پذیری جلو می‌بریم.</p>
          <Bar />
        </div>
        <div data-group className="grid gap-5 [perspective:1000px] sm:grid-cols-2 lg:order-1">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} variant={index % 2} />
          ))}
        </div>
      </div>
    </section>
  );
}

                                                   

function Workflow({ steps }) {
  const rootRef = useRef(null);
  const fillH = useRef(null);
  const fillV = useRef(null);
  const detailRef = useRef(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const visible = useInView(rootRef);
  const last = Math.max(1, steps.length - 1);

  useEffect(() => {
    if (!auto || !visible || prefersReducedMotion()) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % steps.length), 4200);
    return () => clearInterval(timer);
  }, [auto, visible, steps.length]);

  useEffect(() => {
    const progress = active / last;
    const duration = prefersReducedMotion() ? 0 : 0.8;
    const tweens = [
      gsap.to(fillH.current, { scaleX: progress, duration, ease: "power3.inOut" }),
      gsap.to(fillV.current, { scaleY: progress, duration, ease: "power3.inOut" }),
    ];
    return () => tweens.forEach((tween) => tween.kill());
  }, [active, last]);

  useEffect(() => {
    const el = detailRef.current;
    if (!el || prefersReducedMotion()) return;
    const tween = gsap.fromTo(el.querySelectorAll("[data-swap]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power3.out", clearProps: "transform" });
    return () => tween.kill();
  }, [active]);

  const pick = (index) => {
    setAuto(false);
    setActive(index);
  };
  const step = steps[active] ?? steps[0];

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="py-12 lg:py-16">
      <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-14`}>
        <div data-reveal className="space-y-5">
          <Eyebrow>روند کار ما</Eyebrow>
          <Heading as="h2" accent="اجرا">
            از ایده تا
          </Heading>
          <p className="max-w-xs text-[15px] leading-8 text-[var(--color-muted)]">یک مسیر روشن، از شناخت نیاز تا انتشار محصول؛ بدون مرحله‌های مبهم و تصمیم‌های عجولانه.</p>
          <Bar />
        </div>

        <div ref={rootRef} data-reveal className={`${PANEL} relative rounded-[28px] p-5 sm:p-8`}>
          <ol className="relative grid gap-9 md:grid-cols-4 md:gap-4">
                                                          
            <span aria-hidden="true" className="absolute top-9 right-[12.5%] left-[12.5%] hidden border-t border-dashed border-[var(--color-border)] md:block" />
            <span
              aria-hidden="true"
              ref={fillH}
              className="absolute top-9 right-[12.5%] left-[12.5%] hidden h-0.5 origin-right rounded-full bg-[var(--color-primary)] md:block"
              style={{ transform: "scaleX(0)" }}
            />
                                                    
            <span aria-hidden="true" className="absolute top-9 right-9 bottom-9 border-r border-dashed border-[var(--color-border)] md:hidden" />
            <span
              aria-hidden="true"
              ref={fillV}
              className="absolute top-9 right-[35px] bottom-9 w-0.5 origin-top rounded-full bg-[var(--color-primary)] md:hidden"
              style={{ transform: "scaleY(0)" }}
            />

            {steps.map(({ title, icon }, index) => {
              const on = index === active;
              const done = index < active;
              return (
                <li key={title} className="relative">
                  <button
                    type="button"
                    onClick={() => pick(index)}
                    onPointerEnter={() => pick(index)}
                    onFocus={() => pick(index)}
                    aria-current={on ? "step" : undefined}
                    className={`group ${FOCUS} flex w-full cursor-pointer items-center gap-5 rounded-2xl text-start md:flex-col md:gap-4 md:text-center`}
                  >
                    <span
                      className={`relative flex size-[72px] flex-none items-center justify-center rounded-full border transition-all duration-500 ${
                        on
                          ? "scale-105 border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-[0_0_0_8px_var(--color-glow)]"
                          : done
                            ? "border-[var(--color-primary)] bg-[var(--color-secondary)] text-[var(--color-primary)]"
                            : "border-[var(--color-border)] bg-[var(--color-secondary)] text-[var(--color-muted)] group-hover:border-[var(--color-primary)]"
                      }`}
                    >
                      {on && (
                        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[var(--color-primary)] opacity-30 motion-safe:animate-ping" />
                      )}
                      <Icon name={icon} className="relative size-8" />
                      <span
                        aria-hidden="true"
                        className={`absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-500 ${
                          on
                            ? "bg-[var(--color-on-primary)] text-[var(--color-primary)]"
                            : "bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                        }`}
                      >
                        {toFa(index + 1)}
                      </span>
                    </span>
                    <span
                      className={`text-[15px] leading-7 font-semibold transition-colors duration-300 md:max-w-[10rem] ${
                        on ? "text-[var(--color-text)]" : "text-[var(--color-muted)]"
                      }`}
                    >
                      {title}
                    </span>
                  </button>
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[26px] left-[-0.5rem] hidden size-5 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-primary)] md:flex"
                    >
                      <Icon name="arrowLeft" className="size-4" />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <div
            ref={detailRef}
            data-spot
            aria-live="polite"
            className={`${SPOT} relative mt-9 overflow-hidden rounded-2xl bg-[var(--color-secondary)] p-6 sm:p-8`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-6 hidden text-[104px] leading-none font-extrabold text-[color-mix(in_srgb,var(--color-primary)_17%,transparent)] select-none sm:block"
            >
              {toFa(active + 1)}
            </span>
            <div className="relative">
              <div data-swap className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-[var(--color-primary)]">
                  مرحله‌ی {toFa(active + 1)} از {toFa(steps.length)}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
              </div>
              <h3 data-swap className="mt-3 text-[22px] font-extrabold text-[var(--color-text)]">
                {step.title}
              </h3>
              {step.text && (
                <p data-swap className="mt-2 max-w-xl text-[15px] leading-8 text-[var(--color-muted)]">
                  {step.text}
                </p>
              )}
              {step.outputs?.length > 0 && (
                <ul data-swap className="mt-5 flex flex-wrap items-center gap-2">
                  <li className="me-1 text-[13px] text-[var(--color-muted)]">خروجی این مرحله:</li>
                  {step.outputs.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[color-mix(in_srgb,var(--color-primary)_40%,var(--color-border))] bg-[color-mix(in_srgb,var(--color-primary)_8%,transparent)] px-3.5 py-1 text-[13px] text-[var(--color-text)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

                                

export default function AboutPage({
  heroImage,
  team = DEFAULT_TEAM,
  skills = SKILLS,
  steps = STEPS,
  links = NAV_LINKS,
  activeHref = "/about",
  contactHref = "/contact",
  showNav = true,
  logo,
  onToggleTheme,
}) {
  const rootRef = useRef(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const q = gsap.utils.selector(root);
    const once = (trigger, start = "top 88%") => ({ trigger, start, once: true });

                              
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const rise = { autoAlpha: 0, y: 26, duration: 0.8, ease: "power3.out", clearProps: "opacity,visibility,transform" };

        q("[data-reveal]").forEach((el) => gsap.from(el, { ...rise, scrollTrigger: once(el) }));
        q("[data-group]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-item]"), { ...rise, duration: 0.7, stagger: 0.08, scrollTrigger: once(group, "top 85%") });
        });
        q("[data-hero-copy]").forEach((copy) => {
          gsap.from(copy.querySelectorAll("[data-item]"), { ...rise, stagger: 0.1, delay: 0.25, scrollTrigger: once(copy, "top 92%") });
          gsap.from(copy.querySelectorAll("[data-word]"), { yPercent: 115, duration: 1, stagger: 0.14, delay: 0.15, ease: "power4.out", clearProps: "transform", scrollTrigger: once(copy, "top 92%") });
        });
        q("[data-hero-zoom]").forEach((el) => {
          gsap.from(el, { scale: 1.1, duration: 1.8, ease: "power2.out", clearProps: "transform", scrollTrigger: once(el.parentElement, "top 95%") });
        });

                                              
        q("[data-chart]").forEach((chart) => {
          chart.querySelectorAll("[data-seg]").forEach((seg, index) => {
            const length = Number(seg.dataset.len);
            gsap.fromTo(
              seg,
              { strokeDasharray: `0 ${DONUT_C}` },
              { strokeDasharray: `${length} ${DONUT_C - length}`, duration: 1.2, delay: 0.1 + index * 0.12, ease: "power3.out", scrollTrigger: once(chart, "top 82%") },
            );
          });
        });

                                       
        q("[data-progress]").forEach((bar) => {
          gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 } });
        });

                                                                                
        const keys = q("[data-key]");
        if (keys.length) {
          gsap.to(keys, { opacity: "random(0.25, 0.9)", duration: "random(0.25, 0.7)", repeat: -1, yoyo: true, repeatRefresh: true, stagger: { each: 0.03, from: "random" }, ease: "sine.inOut" });
        }
        q("[data-pulse]").forEach((el) => gsap.fromTo(el, { opacity: 0.45 }, { opacity: 1, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" }));
        q("[data-dust]").forEach((el) => {
          gsap.to(el, { y: "random(-18, 18)", x: "random(-10, 10)", duration: "random(3, 6)", repeat: -1, yoyo: true, repeatRefresh: true, ease: "sine.inOut" });
        });
        q("[data-star]").forEach((star) => {
          gsap.to(star, { opacity: gsap.utils.random(0.15, 0.4), duration: gsap.utils.random(1.6, 3.4), repeat: -1, yoyo: true, ease: "sine.inOut", delay: gsap.utils.random(0, 2) });
        });
      },
      root,
    );

                                                               
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cleanups = [];

        q("[data-parallax]").forEach((box) => {
          const layers = Array.from(box.querySelectorAll("[data-depth]"));
          if (!layers.length) return;
          const move = (event) => {
            const rect = box.getBoundingClientRect();
            const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            layers.forEach((layer) => {
              const depth = Number(layer.dataset.depth);
              gsap.to(layer, { x: -nx * depth, y: -ny * depth * 0.6, duration: 1, ease: "power3.out", overwrite: "auto" });
            });
          };
          const leave = () => gsap.to(layers, { x: 0, y: 0, duration: 1.2, ease: "power3.out", overwrite: "auto" });
          box.addEventListener("pointermove", move);
          box.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            box.removeEventListener("pointermove", move);
            box.removeEventListener("pointerleave", leave);
          });
        });

        q("[data-tilt]").forEach((card) => {
          const inner = card.querySelector("[data-tilt-inner]");
          const move = (event) => {
            const rect = card.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, { rotationY: nx * 10, rotationX: -ny * 8, transformPerspective: 900, duration: 0.5, ease: "power3.out", overwrite: "auto" });
            if (inner) gsap.to(inner, { x: nx * -14, y: ny * -8, duration: 0.6, ease: "power3.out", overwrite: "auto" });
          };
          const leave = () => {
            gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
            if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "power3.out", overwrite: "auto" });
          };
          card.addEventListener("pointermove", move);
          card.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", move);
            card.removeEventListener("pointerleave", leave);
            gsap.set([card, inner].filter(Boolean), { clearProps: "transform" });
          });
        });

        const spot = (event) => {
          const el = event.target instanceof Element ? event.target.closest("[data-spot]") : null;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          el.style.setProperty("--my", `${event.clientY - rect.top}px`);
        };
        root.addEventListener("pointermove", spot, { passive: true });
        cleanups.push(() => root.removeEventListener("pointermove", spot));

        return () => cleanups.forEach((fn) => fn());
      },
      root,
    );

    return () => media.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      dir="rtl"
      lang="fa"
      className="relative isolate overflow-x-clip bg-[var(--color-bg)] font-vazirmatn text-[var(--color-text)]"
    >
                                               
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(var(--color-dots-muted)_1px,transparent_1.5px)] [background-size:26px_26px]" />
        <div className="absolute -top-40 -left-40 size-[620px] rounded-full [background-image:radial-gradient(closest-side,var(--color-glow),transparent)]" />
        <div className="absolute top-[34%] -right-48 size-[640px] rounded-full [background-image:radial-gradient(closest-side,var(--color-glow),transparent)]" />
        <div className="absolute bottom-[8%] -left-48 size-[640px] rounded-full [background-image:radial-gradient(closest-side,var(--color-glow),transparent)]" />
      </div>

      <main>
        <Hero image={heroImage} projectsHref={links.find((l) => l.icon === "work")?.href ?? "/projects"} />
        <Skills skills={skills} />
        <Team team={team} />
        <Workflow steps={steps} />
        <Contact href={contactHref} logo={logo} scene={MountainScene} Magnetic={Magnetic} Logo={Logo} Icon={Icon} container={CONTAINER} spot={SPOT} focus={FOCUS} />
      </main>
    </div>
  );
}