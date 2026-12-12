
import 'package:flutter/material.dart';

const brand = Color(0xFF1F8A70);
const paper = Color(0xFFF7F5F0);
const ink = Color(0xFF111418);

final lightTheme = ThemeData(
  brightness: Brightness.light,
  colorScheme: ColorScheme.fromSeed(seedColor: brand, primary: brand, surface: Color(0xFFFFFFFF)),
  scaffoldBackgroundColor: paper,
  useMaterial3: true,
);
final darkTheme = ThemeData(
  brightness: Brightness.dark,
  colorScheme: ColorScheme.fromSeed(seedColor: Color(0xFF3FBF9B), brightness: Brightness.dark),
  scaffoldBackgroundColor: Color(0xFF0F1412),
  useMaterial3: true,
);

void main() => runApp(const Tallyboard());

class Tallyboard extends StatelessWidget {
  const Tallyboard({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Tallyboard',
        debugShowCheckedModeBanner: false,
        theme: lightTheme,
        darkTheme: darkTheme,
        themeMode: ThemeMode.light,
        routes: {
          '/': (c) => const Page(title: 'Where did this month go?', body: 'Drop receipts. Tallyboard groups every total.', cta: 'Start a report'),
          '/history': (c) => const Page(title: 'History', body: 'September · August · July (demo data)', cta: 'Open report'),
          '/result': (c) => const Page(title: '\$2,418.60 this month', body: 'Travel · Food · Software · Office', cta: 'Export CSV'),
        },
      );
}

class Page extends StatelessWidget {
  const Page({super.key, required this.title, required this.body, required this.cta});
  final String title, body, cta;
  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(title: const Text('Tallyboard', style: TextStyle(color: brand, fontWeight: FontWeight.w700))),
        body: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(title, style: const TextStyle(fontSize: 34, fontWeight: FontWeight.w700, color: ink)),
            const SizedBox(height: 12),
            Text(body, style: const TextStyle(fontSize: 18)),
            const SizedBox(height: 24),
            for (final w in [0.9, 0.6, 0.4])
              Container(margin: const EdgeInsets.symmetric(vertical: 6), height: 14,
                  width: 300 * w, decoration: BoxDecoration(color: brand, borderRadius: BorderRadius.circular(7))),
            const SizedBox(height: 24),
            FilledButton(onPressed: () {}, child: Text(cta)),
          ]),
        ),
      );
}
